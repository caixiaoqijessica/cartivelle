"use client";

import { useEffect, useRef } from "react";
import { OrbitControls, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { CityPreview } from "@/lib/types";
import { GlobeMarker, type MarkerHoverState } from "./GlobeMarker";

const SPIN_SPEED = 0.08;

interface GlobeSceneProps {
  previews: CityPreview[];
  onMarkerHover?: (state: MarkerHoverState | null) => void;
}

export function GlobeScene({ previews, onMarkerHover }: GlobeSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const markerHoveredRef = useRef(false);
  const radius = 1;
  const earthMap = useTexture("/world-map.png");

  useEffect(() => {
    earthMap.colorSpace = THREE.SRGBColorSpace;
    earthMap.anisotropy = 8;
  }, [earthMap]);

  const handleMarkerHover = (state: MarkerHoverState | null) => {
    markerHoveredRef.current = state !== null;
    onMarkerHover?.(state);
  };

  useFrame((_, delta) => {
    if (groupRef.current && !markerHoveredRef.current) {
      groupRef.current.rotation.y += delta * SPIN_SPEED;
    }
  });

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 3, 5]} intensity={0.8} />
      <hemisphereLight args={["#ffffff", "#ffffff", 0.5]} />

      <group ref={groupRef} rotation={[0, Math.PI, 0]}>
        <mesh>
          <sphereGeometry args={[radius, 64, 64]} />
          <meshBasicMaterial map={earthMap} toneMapped={false} />
        </mesh>

        {previews.map((preview) => (
          <GlobeMarker
            key={preview.city.slug}
            preview={preview}
            radius={radius}
            onMarkerHover={handleMarkerHover}
          />
        ))}
      </group>

      <OrbitControls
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
