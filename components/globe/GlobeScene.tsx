"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { OrbitControls, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CityPreview } from "@/lib/types";
import { latLngToVector3 } from "@/lib/geo";
import { easeInOutCubic, easeOutBack } from "@/lib/easing";
import { GlobeMarker, type MarkerHoverState } from "./GlobeMarker";
import { GLOBE_CAMERA_DISTANCE, OPENING_LNG, type GlobeView } from "./globe-view";

/** Idle drift, in radians a second: slow enough that Europe stays in view for a while. */
const SPIN_SPEED = 0.03;
/** Globe grows and spins in over this many seconds once the welcome is gone. */
const INTRO_DURATION = 1.8;
/** How far the globe spins in during the intro, in radians. */
const INTRO_TURN = 1.17;
/** Turned back by the intro's spin, so the globe settles on the opening longitude. */
const START_ROTATION = -((OPENING_LNG + 90) * Math.PI) / 180 - INTRO_TURN;
/** First pin drops this long after the intro starts; the rest follow. */
const PIN_DROP_START = 0.7;
const PIN_DROP_STAGGER = 0.035;
/** Clicking a pin: seconds to turn the globe and zoom in before take-off. */
const FLY_DURATION = 1.05;
const FLY_DISTANCE = 1.75;

/**
 * The painted world map, as WebP (the 8192px PNG it came from was 48 MB).
 * Phones and small GPUs get the 4K copy: it looks the same at their size and
 * an 8K texture takes ~170 MB of GPU memory once decoded.
 */
function pickEarthMap(maxTextureSize: number): string {
  const largeScreen =
    typeof window !== "undefined" &&
    Math.min(window.screen.width, window.screen.height) >= 700;
  return maxTextureSize >= 8192 && largeScreen
    ? "/world-map-8k.webp"
    : "/world-map-4k.webp";
}

function introProgress(since: number): number {
  return Math.min(1, Math.max(0, since / INTRO_DURATION));
}

/** Fast at first, then eases away to the idle drift. */
function spinEase(t: number): number {
  return 1 - (1 - t) ** 4;
}

interface FlyState {
  from: THREE.Quaternion;
  to: THREE.Quaternion;
  fromDistance: number;
  startedAt: number;
  preview: CityPreview;
  arrived: boolean;
}

interface GlobeSceneProps {
  previews: CityPreview[];
  /** False while the welcome intro is up; the globe waits off-stage. */
  started: boolean;
  onMarkerHover?: (state: MarkerHoverState | null, immediate?: boolean) => void;
  /** The globe has finished flying to a clicked pin. */
  onArrive: (preview: CityPreview) => void;
  /** Filled in every frame with how the globe is turned, for the page around it. */
  view?: GlobeView;
  /** While true the idle spin pauses (a pin's card is open). */
  holdRef?: React.RefObject<boolean>;
  /** Filled in with "fly to this city", for the pin's card to call. */
  selectRef?: React.RefObject<((preview: CityPreview) => void) | null>;
}

export function GlobeScene({
  previews,
  started,
  onMarkerHover,
  onArrive,
  view,
  holdRef,
  selectRef,
}: GlobeSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const markerHoveredRef = useRef(false);
  const introStartRef = useRef<number | null>(null);
  const introTimeRef = useRef(-1);
  const flyRef = useRef<FlyState | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const camera = useThree((s) => s.camera);
  const clock = useThree((s) => s.clock);
  const maxTextureSize = useThree((s) => s.gl.capabilities.maxTextureSize);
  const radius = 1;
  const earthMap = useTexture(pickEarthMap(maxTextureSize));
  const cameraLocal = useMemo(() => new THREE.Vector3(), []);
  const lastLongitudeRef = useRef<number | null>(null);

  useEffect(() => {
    earthMap.colorSpace = THREE.SRGBColorSpace;
    earthMap.anisotropy = 8;
  }, [earthMap]);

  // If navigation is cancelled and we're still here, hand the globe back.
  useEffect(() => {
    if (!selectedSlug) return;
    const t = setTimeout(() => {
      flyRef.current = null;
      setSelectedSlug(null);
      if (controlsRef.current) controlsRef.current.enabled = true;
    }, 6000);
    return () => clearTimeout(t);
  }, [selectedSlug]);

  const handleMarkerHover = (state: MarkerHoverState | null, immediate?: boolean) => {
    markerHoveredRef.current = state !== null;
    onMarkerHover?.(state, immediate);
  };

  const handleSelect = (preview: CityPreview) => {
    const group = groupRef.current;
    if (!group || flyRef.current) return;

    // Smallest turn that brings this pin to face the camera.
    const pinWorld = latLngToVector3(preview.city.lat, preview.city.lng, 1)
      .applyQuaternion(group.quaternion)
      .normalize();
    const toCamera = camera.position.clone().normalize();
    const turn = new THREE.Quaternion().setFromUnitVectors(pinWorld, toCamera);

    flyRef.current = {
      from: group.quaternion.clone(),
      to: turn.multiply(group.quaternion.clone()),
      fromDistance: camera.position.length(),
      startedAt: clock.elapsedTime,
      preview,
      arrived: false,
    };
    if (controlsRef.current) controlsRef.current.enabled = false;
    markerHoveredRef.current = false;
    onMarkerHover?.(null, true);
    document.body.style.cursor = "auto";
    setSelectedSlug(preview.city.slug);
  };

  // Let the pin's card (HTML outside the canvas) start the same fly-to.
  useEffect(() => {
    if (selectRef) selectRef.current = handleSelect;
  });

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const now = state.clock.elapsedTime;

    if (started && introStartRef.current === null) introStartRef.current = now;
    const since =
      introStartRef.current === null ? -1 : now - introStartRef.current;
    const previousIntro = introProgress(introTimeRef.current);
    introTimeRef.current = since;

    // Intro: grow from a smaller globe with a little overshoot.
    const intro = introProgress(since);
    group.visible = since >= 0;
    group.scale.setScalar(0.55 + 0.45 * easeOutBack(intro, 1.2));

    const fly = flyRef.current;
    if (fly) {
      const t = (now - fly.startedAt) / FLY_DURATION;
      const e = easeInOutCubic(t);
      group.quaternion.slerpQuaternions(fly.from, fly.to, e);
      camera.position.setLength(
        THREE.MathUtils.lerp(fly.fromDistance, FLY_DISTANCE, e)
      );
      if (t >= 1 && !fly.arrived) {
        fly.arrived = true;
        onArrive(fly.preview);
      }
      return;
    }

    if (since >= 0 && !markerHoveredRef.current && !holdRef?.current) {
      // The intro's spin follows the clock, not the frames, so a slow frame while the map
      // loads can't carry the globe past its opening view.
      const spunIn = INTRO_TURN * (spinEase(intro) - spinEase(previousIntro));
      group.rotation.y += Math.min(delta, 0.1) * SPIN_SPEED + spunIn;
    }
  });

  // Share the view with the page: the longitude facing the camera (from the
  // spin, a drag and the fly-to alike), the camera height and the zoom.
  useFrame(() => {
    const group = groupRef.current;
    if (!view || !group) return;
    group.updateMatrixWorld();
    group.worldToLocal(cameraLocal.copy(camera.position));
    const longitude = Math.atan2(cameraLocal.x, cameraLocal.z);
    const last = lastLongitudeRef.current ?? longitude;
    const step =
      ((((longitude - last + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) %
        (2 * Math.PI)) -
      Math.PI;
    lastLongitudeRef.current = longitude;
    if (step !== 0) view.turn.set(view.turn.get() - step);

    const distance = camera.position.length();
    view.tilt.set(Math.acos(camera.position.y / distance) - Math.PI / 2);
    view.zoom.set(
      Math.tan(Math.asin(radius / distance)) /
        Math.tan(Math.asin(radius / GLOBE_CAMERA_DISTANCE))
    );
  });

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 3, 5]} intensity={0.8} />
      <hemisphereLight args={["#ffffff", "#ffffff", 0.5]} />

      <group ref={groupRef} rotation={[0, START_ROTATION, 0]} visible={false}>
        {/* The globe swallows pointer events so pins on the far side can't be hovered through it. */}
        <mesh
          onPointerOver={(e) => e.stopPropagation()}
          onPointerMove={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <sphereGeometry args={[radius, 64, 64]} />
          <meshBasicMaterial map={earthMap} toneMapped={false} />
        </mesh>

        {previews.map((preview, index) => (
          <GlobeMarker
            key={preview.city.slug}
            preview={preview}
            radius={radius}
            introTimeRef={introTimeRef}
            appearDelay={PIN_DROP_START + index * PIN_DROP_STAGGER}
            selected={selectedSlug === preview.city.slug}
            dimmed={selectedSlug !== null && selectedSlug !== preview.city.slug}
            onMarkerHover={handleMarkerHover}
            onSelect={handleSelect}
          />
        ))}
      </group>

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom
        minDistance={1.15}
        maxDistance={3.5}
        rotateSpeed={0.4}
        zoomSpeed={0.6}
        dampingFactor={0.05}
        enableDamping
      />
    </>
  );
}
