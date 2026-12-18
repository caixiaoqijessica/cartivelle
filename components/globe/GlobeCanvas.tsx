"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import type { CityPreview } from "@/lib/types";
import { GlobeScene } from "./GlobeScene";
import { GlobeSkeleton } from "@/components/ui/Skeleton";
import { GlobeFallback } from "./GlobeFallback";
import { MarkerPreviewCard } from "./MarkerPreviewCard";
import type { MarkerHoverState } from "./GlobeMarker";
import { useCityTransition } from "@/components/transition/PageTransitionProvider";

interface GlobeCanvasProps {
  previews: CityPreview[];
  /** False while the welcome intro is showing. */
  started: boolean;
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

export function GlobeCanvas({ previews, started }: GlobeCanvasProps) {
  const [markerHover, setMarkerHover] = useState<MarkerHoverState | null>(null);
  const { openCity } = useCityTransition();
  const handleArrive = useCallback(
    (preview: CityPreview) => openCity(preview.city.slug, preview.city.name),
    [openCity]
  );

  return (
    <WebGLCheck previews={previews}>
      <div className="relative h-full w-full">
        <Canvas
          camera={{ position: [0, 0, 2.85], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <Suspense fallback={null}>
            <GlobeScene
              previews={previews}
              started={started}
              onMarkerHover={setMarkerHover}
              onArrive={handleArrive}
            />
          </Suspense>
        </Canvas>

        <AnimatePresence>
          {markerHover && (
            <div
              key={markerHover.preview.city.slug}
              className="pointer-events-none fixed z-40"
              style={{
                left: markerHover.x,
                top: markerHover.y,
                transform: "translate(-50%, calc(-100% - 14px))",
              }}
            >
              <MarkerPreviewCard preview={markerHover.preview} />
            </div>
          )}
        </AnimatePresence>
      </div>
    </WebGLCheck>
  );
}
