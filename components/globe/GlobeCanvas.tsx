"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import type { CityPreview } from "@/lib/types";
import { GlobeScene } from "./GlobeScene";
import { GlobeSkeleton } from "@/components/ui/Skeleton";
import { GlobeFallback } from "./GlobeFallback";
import { MarkerPreviewCard } from "./MarkerPreviewCard";
import type { MarkerHoverState } from "./GlobeMarker";

interface GlobeCanvasProps {
  previews: CityPreview[];
}

function WebGLCheck({
  children,
  previews,
}: {
  children: React.ReactNode;
  previews: CityPreview[];
}) {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setSupported(!!gl);
    } catch {
      setSupported(false);
    }
  }, []);

  if (supported === null) return <GlobeSkeleton />;
  if (!supported) return <GlobeFallback previews={previews} />;

  return <>{children}</>;
}

export function GlobeCanvas({ previews }: GlobeCanvasProps) {
  const [markerHover, setMarkerHover] = useState<MarkerHoverState | null>(null);

  return (
    <WebGLCheck previews={previews}>
      <div className="relative h-full w-full">
        <Canvas
          camera={{ position: [0, 0, 2.5], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <Suspense fallback={null}>
            <GlobeScene
              previews={previews}
              onMarkerHover={setMarkerHover}
            />
          </Suspense>
        </Canvas>

        {markerHover && (
          <div
            className="pointer-events-none fixed z-50"
            style={{
              left: markerHover.x,
              top: markerHover.y,
              transform: "translate(-50%, calc(-100% - 14px))",
            }}
          >
            <MarkerPreviewCard preview={markerHover.preview} />
          </div>
        )}
      </div>
    </WebGLCheck>
  );
}
