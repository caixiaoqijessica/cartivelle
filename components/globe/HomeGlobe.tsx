"use client";

import dynamic from "next/dynamic";
import { Suspense, useCallback, useState } from "react";
import type { CityPreview } from "@/lib/types";
import { GlobeSkeleton } from "@/components/ui/Skeleton";
import { GlobeFallback } from "@/components/globe/GlobeFallback";
import { WelcomeIntro } from "@/components/home/WelcomeIntro";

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

/** The home page is just the globe: welcome intro first, then explore. */
export function HomeGlobe({ previews }: HomeGlobeProps) {
  const [started, setStarted] = useState(false);
  const start = useCallback(() => setStarted(true), []);

  return (
    <section className="relative h-dvh min-h-[560px] pt-16">
      <h1 className="sr-only">Jessica&rsquo;s digital atlas</h1>

      {/* data-lenis-prevent: the wheel zooms the globe instead of scrolling the page */}
      <div className="absolute inset-0 top-16" data-lenis-prevent>
        <Suspense fallback={<GlobeSkeleton />}>
          <GlobeCanvas previews={previews} started={started} />
        </Suspense>
      </div>

      <WelcomeIntro onDone={start} />

      {/* Hidden fallback for no-JS */}
      <noscript>
        <GlobeFallback previews={previews} />
      </noscript>
    </section>
  );
}
