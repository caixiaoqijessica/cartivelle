"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { latLngToVector3 } from "@/lib/geo";
import type { CityPreview } from "@/lib/types";

/** Keeps markers ~same screen size; at REFERENCE_DISTANCE world scale is 1. */
export const REFERENCE_DISTANCE = 2.5;
export const MARKER_SCALE_FACTOR = 1 / REFERENCE_DISTANCE;

const PIN_BALL_RADIUS = 0.012;
const PIN_NEEDLE_HEIGHT = 0.042;
const PIN_NEEDLE_RADIUS = 0.0035;
const PIN_HIT_RADIUS = 0.032;

export interface MarkerHoverState {
  preview: CityPreview;
  x: number;
  y: number;
}

interface GlobeMarkerProps {
  preview: CityPreview;
  radius: number;
  onMarkerHover?: (state: MarkerHoverState | null) => void;
}

function useSurfaceOrientation(position: THREE.Vector3) {
  return useMemo(() => {
    const outward = position.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      outward
    );
  }, [position.x, position.y, position.z]);
}

export function GlobeMarker({
  preview,
  radius,
  onMarkerHover,
}: GlobeMarkerProps) {
  const router = useRouter();
  const groupRef = useRef<THREE.Group>(null);
  const pinRef = useRef<THREE.Group>(null);
  const hoveredRef = useRef(false);
  const [hovered, setHovered] = useState(false);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const targetScale = useMemo(() => new THREE.Vector3(), []);

  const position = latLngToVector3(
    preview.city.lat,
    preview.city.lng,
    radius + 0.001
  );
  const orientation = useSurfaceOrientation(position);

  const ballColor = hovered ? "#ff6b5a" : "#e63946";
  const needleColor = hovered ? "#6b6b6b" : "#3d3d3d";

  const clearHover = () => {
    if (!hoveredRef.current) return;
    hoveredRef.current = false;
    setHovered(false);
    onMarkerHover?.(null);
    document.body.style.cursor = "auto";
  };

  useFrame(({ camera, gl }) => {
    if (!groupRef.current || !pinRef.current) return;

    groupRef.current.getWorldPosition(worldPos);
    const distance = camera.position.distanceTo(worldPos);
    const baseScale = distance * MARKER_SCALE_FACTOR;
    const hoverScale = baseScale * (hoveredRef.current ? 1.15 : 1);

    targetScale.set(hoverScale, hoverScale, hoverScale);
    pinRef.current.scale.lerp(targetScale, 0.12);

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
    router.push(`/city/${preview.city.slug}`);
  };

  const pointerHandlers = {
    onPointerOver: handlePointerOver,
    onPointerOut: handlePointerOut,
    onClick: handleClick,
  };

  // Local +Y points outward from globe; needle sits on surface, ball at tip
  const ballY = PIN_NEEDLE_HEIGHT * 0.5 + PIN_BALL_RADIUS;
  const needleY = PIN_NEEDLE_HEIGHT * 0.5;

  return (
    <group ref={groupRef} position={position}>
      <group ref={pinRef} quaternion={orientation}>
        {/* Invisible hit target for easier hover/click */}
        <mesh {...pointerHandlers}>
          <sphereGeometry args={[PIN_HIT_RADIUS, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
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
            emissiveIntensity={hovered ? 0.35 : 0.15}
            roughness={0.45}
            metalness={0.05}
          />
        </mesh>
      </group>
    </group>
  );
}
