"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import type { CityPreview } from "@/lib/types";
import { cn } from "@/lib/utils";
import { GlobeScene } from "./GlobeScene";
import { GlobeSkeleton } from "@/components/ui/Skeleton";
import { GlobeFallback } from "./GlobeFallback";
import { MarkerPreviewCard } from "./MarkerPreviewCard";
import type { MarkerHoverState } from "./GlobeMarker";
import { GLOBE_CAMERA_DISTANCE, GLOBE_FOV, type GlobeView } from "./globe-view";
import { useCityTransition } from "@/components/transition/PageTransitionProvider";

/** How long a pin's card waits after the pointer leaves before closing. */
const CARD_GRACE_MS = 350;
/** Space between the card and the pin it points at. */
const CARD_GAP_PX = 14;
/** Pins higher up the screen than this get their card below them (header + card height). */
const CARD_FLIP_Y = 300;

interface GlobeCanvasProps {
  previews: CityPreview[];
  /** False while the welcome intro is showing. */
  started: boolean;
  /** Receives the globe's turn, tilt and zoom every frame. */
  view?: GlobeView;
  /** A click on empty sky (not the globe or a pin), in screen coordinates. */
  onSkyClick?: (x: number, y: number) => void;
  /** The pointer moved over the canvas; return true to show a pointer cursor there. */
  onSkyHover?: (x: number, y: number) => boolean;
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

export function GlobeCanvas({
  previews,
  started,
  view,
  onSkyClick,
  onSkyHover,
}: GlobeCanvasProps) {
  const [markerHover, setMarkerHover] = useState<MarkerHoverState | null>(null);
  const { openCity } = useCityTransition();
  const handleArrive = useCallback(
    (preview: CityPreview) => openCity(preview.city.slug, preview.city.name),
    [openCity]
  );

  // The card stays open for a moment after the pointer leaves the pin, and for
  // as long as the pointer is on the card, so it can be reached and clicked.
  // While it's open the globe holds still so the pin stays under the card.
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const overCardRef = useRef(false);
  const holdRef = useRef(false);
  const selectRef = useRef<((preview: CityPreview) => void) | null>(null);

  useEffect(() => {
    holdRef.current = markerHover !== null;
  }, [markerHover]);

  useEffect(
    () => () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    },
    []
  );

  const cancelHide = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = null;
  };

  const hideSoon = () => {
    cancelHide();
    hideTimerRef.current = setTimeout(() => {
      hideTimerRef.current = null;
      if (!overCardRef.current) setMarkerHover(null);
    }, CARD_GRACE_MS);
  };

  const handleMarkerHover = (state: MarkerHoverState | null, immediate?: boolean) => {
    if (state) {
      cancelHide();
      setMarkerHover(state);
    } else if (immediate) {
      cancelHide();
      overCardRef.current = false;
      setMarkerHover(null);
    } else if (!overCardRef.current) {
      hideSoon();
    }
  };

  const flyTo = (preview: CityPreview) => {
    cancelHide();
    overCardRef.current = false;
    setMarkerHover(null);
    selectRef.current?.(preview);
  };

  return (
    <WebGLCheck previews={previews}>
      <div
        className="relative h-full w-full"
        onPointerMove={(e) => {
          if (!onSkyHover) return;
          e.currentTarget.style.cursor = onSkyHover(e.clientX, e.clientY) ? "pointer" : "";
        }}
        onPointerLeave={(e) => {
          if (!onSkyHover) return;
          onSkyHover(Number.NaN, Number.NaN);
          e.currentTarget.style.cursor = "";
        }}
      >
        <Canvas
          camera={{ position: [0, 0, GLOBE_CAMERA_DISTANCE], fov: GLOBE_FOV }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
          onPointerMissed={(e) => onSkyClick?.(e.clientX, e.clientY)}
        >
          <Suspense fallback={null}>
            <GlobeScene
              previews={previews}
              started={started}
              onMarkerHover={handleMarkerHover}
              onArrive={handleArrive}
              view={view}
              holdRef={holdRef}
              selectRef={selectRef}
            />
          </Suspense>
        </Canvas>

        <AnimatePresence>
          {markerHover && (
            <div
              key={markerHover.preview.city.slug}
              className="fixed z-40"
              style={{
                left: markerHover.x,
                top: markerHover.y,
                transform:
                  markerHover.y < CARD_FLIP_Y
                    ? `translate(-50%, ${CARD_GAP_PX}px)`
                    : `translate(-50%, calc(-100% - ${CARD_GAP_PX}px))`,
              }}
              onPointerEnter={() => {
                overCardRef.current = true;
                cancelHide();
              }}
              onPointerLeave={() => {
                overCardRef.current = false;
                hideSoon();
              }}
            >
              <MarkerPreviewCard
                preview={markerHover.preview}
                below={markerHover.y < CARD_FLIP_Y}
                onFly={() => flyTo(markerHover.preview)}
              />
              {/* Invisible bridge over most of the gap to the pin, so moving onto the card never closes it. */}
              <span
                aria-hidden
                className={cn(
                  "absolute left-1/2 w-16 -translate-x-1/2 cursor-pointer",
                  markerHover.y < CARD_FLIP_Y ? "bottom-full" : "top-full"
                )}
                style={{ height: CARD_GAP_PX - 4 }}
                onClick={() => flyTo(markerHover.preview)}
              />
            </div>
          )}
        </AnimatePresence>
      </div>
    </WebGLCheck>
  );
}
