"use client";

import dynamic from "next/dynamic";
import { Suspense, useCallback, useMemo, useRef, useState } from "react";
import { useMotionValue } from "framer-motion";
import type { CityPreview } from "@/lib/types";
import { cn } from "@/lib/utils";
import { GlobeSkeleton } from "@/components/ui/Skeleton";
import { GlobeFallback } from "@/components/globe/GlobeFallback";
import { WelcomeIntro } from "@/components/home/WelcomeIntro";
import {
  PlanetNote,
  SpaceBackdrop,
  findPlanetAt,
  type PlanetName,
  type PlanetNoteState,
} from "@/components/home/SpaceBackdrop";

const GlobeCanvas = dynamic(
  () =>
    import("@/components/globe/GlobeCanvas").then((mod) => mod.GlobeCanvas),
  {
    ssr: false,
    loading: () => <GlobeSkeleton />,
  }
);

interface HomeGlobeProps {
  previews: CityPreview[];
}

/** The globe in a night sky: welcome intro first, then explore. The index of places follows it. */
export function HomeGlobe({ previews }: HomeGlobeProps) {
  const [started, setStarted] = useState(false);
  const start = useCallback(() => setStarted(true), []);
  const turn = useMotionValue(0);
  const tilt = useMotionValue(0);
  const zoom = useMotionValue(1);
  const view = useMemo(() => ({ turn, tilt, zoom }), [turn, tilt, zoom]);

  // The planets sit behind the globe's canvas, so the canvas reports pointer
  // moves and clicks on empty sky and we check whether a planet is there.
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredPlanet, setHoveredPlanet] = useState<PlanetName | null>(null);
  const [planetNote, setPlanetNote] = useState<PlanetNoteState | null>(null);
  const closeNote = useCallback(() => setPlanetNote(null), []);

  const planetAt = useCallback(
    (x: number, y: number) =>
      sectionRef.current ? findPlanetAt(sectionRef.current, x, y, zoom.get()) : null,
    [zoom]
  );

  const handleSkyHover = useCallback(
    (x: number, y: number) => {
      const planet = planetAt(x, y);
      setHoveredPlanet(planet);
      return planet !== null;
    },
    [planetAt]
  );

  const handleSkyClick = useCallback(
    (x: number, y: number) => {
      const planet = planetAt(x, y);
      setPlanetNote(planet ? { planet, x, y } : null);
    },
    [planetAt]
  );

  return (
    <section ref={sectionRef} className="relative h-dvh min-h-[560px] pt-16">
      <h1 className="sr-only">Jessica&rsquo;s digital atlas</h1>

      {/* Night sky with planets, aliens, a rocket, a satellite and a black hole. */}
      <div className="absolute inset-x-0 top-16 bottom-0">
        <SpaceBackdrop show={started} view={view} hovered={hoveredPlanet} />
      </div>

      {/* Hidden (with its loading skeleton) until the welcome clouds part. */}
      {/* data-lenis-prevent: the wheel zooms the globe instead of scrolling the page */}
      <div
        className={cn(
          "absolute inset-0 top-16 transition-opacity duration-500",
          started ? "opacity-100" : "opacity-0"
        )}
        data-lenis-prevent
      >
        <Suspense fallback={<GlobeSkeleton />}>
          <GlobeCanvas
            previews={previews}
            started={started}
            view={view}
            onSkyClick={handleSkyClick}
            onSkyHover={handleSkyHover}
          />
        </Suspense>
      </div>

      {/* The globe takes every drag and scroll, so this is also the way down the page on a phone. */}
      <a
        href="#places"
        className={cn(
          "font-hand absolute bottom-6 left-1/2 z-10 flex min-h-11 -translate-x-1/2 items-center bg-note px-5 text-xl whitespace-nowrap text-accent-deep shadow-md transition-opacity duration-500 hover:text-foreground",
          started ? "opacity-100" : "invisible opacity-0"
        )}
      >
        See all {previews.length} places
      </a>

      <PlanetNote note={planetNote} onClose={closeNote} />

      <WelcomeIntro onReveal={start} />

      {/* Hidden fallback for no-JS */}
      <noscript>
        <GlobeFallback previews={previews} />
      </noscript>
    </section>
  );
}
