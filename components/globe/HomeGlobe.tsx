"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { motion } from "framer-motion";
import type { CityPreview } from "@/lib/types";
import { GlobeSkeleton } from "@/components/ui/Skeleton";
import { GlobeFallback } from "@/components/globe/GlobeFallback";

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

export function HomeGlobe({ previews }: HomeGlobeProps) {
  return (
    <section className="relative min-h-[calc(100dvh-4rem)] pt-16">
      <div className="absolute inset-0 top-16">
        <Suspense fallback={<GlobeSkeleton />}>
          <GlobeCanvas previews={previews} />
        </Suspense>
      </div>

      <div className="pointer-events-none relative z-10 flex min-h-[calc(100dvh-4rem)] flex-col justify-end pb-12 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="container-narrow"
        >
          <h1 className="heading-display max-w-xl text-4xl text-foreground md:text-5xl lg:text-6xl">
            A Digital Atlas of Painted Journeys
          </h1>
          <p className="mt-4 max-w-md text-sm tracking-wide text-muted md:text-base">
            Click a marker to explore watercolor postcards and travel photography
            from cities around the world.
          </p>
        </motion.div>
      </div>

      {/* Hidden fallback for no-JS */}
      <noscript>
        <GlobeFallback previews={previews} />
      </noscript>
    </section>
  );
}
