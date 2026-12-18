"use client";

import { useEffect, useRef, useState } from "react";
import { OrbitControls, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CityPreview } from "@/lib/types";
import { latLngToVector3 } from "@/lib/geo";
import { easeInOutCubic, easeOutBack, easeOutCubic } from "@/lib/easing";
import { GlobeMarker, type MarkerHoverState } from "./GlobeMarker";

const SPIN_SPEED = 0.08;
/** Globe grows and spins in over this many seconds once the welcome is gone. */
const INTRO_DURATION = 1.8;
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
  onMarkerHover?: (state: MarkerHoverState | null) => void;
  /** The globe has finished flying to a clicked pin. */
  onArrive: (preview: CityPreview) => void;
}

export function GlobeScene({
  previews,
  started,
  onMarkerHover,
  onArrive,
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

  const handleMarkerHover = (state: MarkerHoverState | null) => {
    markerHoveredRef.current = state !== null;
    onMarkerHover?.(state);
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
    onMarkerHover?.(null);
    document.body.style.cursor = "auto";
    setSelectedSlug(preview.city.slug);
  };

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const now = state.clock.elapsedTime;

    if (started && introStartRef.current === null) introStartRef.current = now;
    const since =
      introStartRef.current === null ? -1 : now - introStartRef.current;
    introTimeRef.current = since;

    // Intro: grow from a smaller globe with a little overshoot.
    const intro = since < 0 ? 0 : Math.min(1, since / INTRO_DURATION);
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

    if (!markerHoveredRef.current) {
      // Extra spin at the start of the intro that eases away to the idle drift.
      const introSpin = since < 0 ? 0 : (1 - easeOutCubic(intro)) * 2.6;
      group.rotation.y += delta * (SPIN_SPEED + introSpin);
    }
  });

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 3, 5]} intensity={0.8} />
      <hemisphereLight args={["#ffffff", "#ffffff", 0.5]} />

      <group ref={groupRef} rotation={[0, Math.PI, 0]} visible={false}>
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
