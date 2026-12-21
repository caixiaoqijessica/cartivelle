"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { latLngToVector3 } from "@/lib/geo";
import { easeOutBack, easeOutCubic } from "@/lib/easing";
import type { CityPreview } from "@/lib/types";

/** Keeps markers ~same screen size; at REFERENCE_DISTANCE world scale is 1. */
export const REFERENCE_DISTANCE = 2.5;
export const MARKER_SCALE_FACTOR = 1 / REFERENCE_DISTANCE;

const PIN_BALL_RADIUS = 0.012;
const PIN_NEEDLE_HEIGHT = 0.042;
const PIN_NEEDLE_RADIUS = 0.0035;
const PIN_HIT_RADIUS = 0.032;
/** Seconds for a pin to drop into place once its turn comes. */
const DROP_DURATION = 0.55;

export interface MarkerHoverState {
  preview: CityPreview;
  x: number;
  y: number;
}

interface GlobeMarkerProps {
  preview: CityPreview;
  radius: number;
  /** Seconds since the globe intro started (-1 before it starts). */
  introTimeRef: React.RefObject<number>;
  /** This pin's turn in the staggered drop, in seconds after the intro starts. */
  appearDelay: number;
  /** This pin was clicked and the globe is flying to it. */
  selected: boolean;
  /** Another pin is selected: stay quiet. */
  dimmed: boolean;
  /** `null` when the pointer leaves the pin; `immediate` hides the card at once. */
  onMarkerHover?: (state: MarkerHoverState | null, immediate?: boolean) => void;
  onSelect: (preview: CityPreview) => void;
}

function hashPhase(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return (h % 1000) / 1000;
}

export function GlobeMarker({
  preview,
  radius,
  introTimeRef,
  appearDelay,
  selected,
  dimmed,
  onMarkerHover,
  onSelect,
}: GlobeMarkerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pinRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const hoveredRef = useRef(false);
  const ripplePhase = useRef(hashPhase(preview.city.slug));
  const [hovered, setHovered] = useState(false);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const targetScale = useMemo(() => new THREE.Vector3(), []);

  const { lat, lng } = preview.city;
  const position = useMemo(
    () => latLngToVector3(lat, lng, radius + 0.001),
    [lat, lng, radius]
  );
  const outward = useMemo(() => position.clone().normalize(), [position]);
  const orientation = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), outward),
    [outward]
  );

  const lit = hovered || selected;
  const ballColor = lit ? "#ff6b5a" : "#e63946";
  const needleColor = lit ? "#6b6b6b" : "#3d3d3d";

  const clearHover = () => {
    if (!hoveredRef.current) return;
    hoveredRef.current = false;
    setHovered(false);
    onMarkerHover?.(null);
    document.body.style.cursor = "auto";
  };

  useFrame(({ camera, gl }, delta) => {
    if (!groupRef.current || !pinRef.current) return;

    // Staggered drop-in once the intro reaches this pin.
    const since = (introTimeRef.current ?? -1) - appearDelay;
    const appear = since <= 0 ? 0 : Math.min(1, since / DROP_DURATION);

    groupRef.current.getWorldPosition(worldPos);
    const distance = camera.position.distanceTo(worldPos);
    const baseScale = distance * MARKER_SCALE_FACTOR;
    const emphasis = selected ? 1.7 : hoveredRef.current ? 1.2 : dimmed ? 0.85 : 1;
    const s = Math.max(0.0001, baseScale * emphasis * easeOutBack(appear));

    targetScale.set(s, s, s);
    pinRef.current.scale.lerp(targetScale, appear < 1 ? 0.5 : 0.14);
    pinRef.current.position
      .copy(outward)
      .multiplyScalar((1 - easeOutCubic(appear)) * 0.22);

    // Ripple ring: idle pulse, livelier on hover, a big burst when selected.
    if (ringRef.current && ringMatRef.current) {
      const speed = selected ? 1.5 : hoveredRef.current ? 1.1 : 0.4;
      ripplePhase.current = (ripplePhase.current + delta * speed) % 1;
      const ph = ripplePhase.current;
      const reach = selected ? 4 : hoveredRef.current ? 2.4 : 1.7;
      ringRef.current.scale.setScalar(0.35 + ph * reach);
      const strength = selected ? 0.95 : hoveredRef.current ? 0.75 : dimmed ? 0.1 : 0.4;
      ringMatRef.current.opacity = (1 - ph) * strength * appear;
    }

    if (!hoveredRef.current) return;

    worldPos.project(camera);

    if (worldPos.z > 1) {
      clearHover();
      return;
    }

    const rect = gl.domElement.getBoundingClientRect();
    onMarkerHover?.({
      preview,
      x: rect.left + (worldPos.x * 0.5 + 0.5) * rect.width,
      y: rect.top + (-worldPos.y * 0.5 + 0.5) * rect.height,
    });
  });

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (dimmed || selected) return;
    hoveredRef.current = true;
    setHovered(true);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    clearHover();
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (dimmed || selected) return;
    clearHover();
    onSelect(preview);
  };

  // Local +Y points outward from globe; needle sits on surface, ball at tip
  const ballY = PIN_NEEDLE_HEIGHT * 0.5 + PIN_BALL_RADIUS;
  const needleY = PIN_NEEDLE_HEIGHT * 0.5;

  return (
    <group ref={groupRef} position={position}>
      <group ref={pinRef} quaternion={orientation} scale={0.0001}>
        {/* Invisible hit target for easier hover/click */}
        <mesh
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <sphereGeometry args={[PIN_HIT_RADIUS, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* Ripple ring lying flat on the globe surface */}
        <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0015, 0]}>
          <ringGeometry args={[0.016, 0.0205, 40]} />
          <meshBasicMaterial
            ref={ringMatRef}
            color="#c17f59"
            transparent
            opacity={0}
            depthWrite={false}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>

        {/* Needle — cone tip points outward, base at globe surface */}
        <mesh position={[0, needleY, 0]}>
          <coneGeometry args={[PIN_NEEDLE_RADIUS, PIN_NEEDLE_HEIGHT, 10]} />
          <meshStandardMaterial
            color={needleColor}
            roughness={0.55}
            metalness={0.35}
          />
        </mesh>

        {/* Red ball head */}
        <mesh position={[0, ballY, 0]}>
          <sphereGeometry args={[PIN_BALL_RADIUS, 16, 16]} />
          <meshStandardMaterial
            color={ballColor}
            emissive={ballColor}
            emissiveIntensity={lit ? 0.35 : 0.15}
            roughness={0.45}
            metalness={0.05}
          />
        </mesh>
      </group>
    </group>
  );
}
