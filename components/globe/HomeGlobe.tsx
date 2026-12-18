"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { motion } from "framer-motion";
import type { CityPreview } from "@/lib/types";
import { GlobeSkeleton } from "@/components/ui/Skeleton";
import { GlobeFallback } from "@/components/globe/GlobeFallback";
import { PaperCard } from "@/components/ui/PaperCard";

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
          <PaperCard tape rotate={-1.5} className="max-w-xl">
            <p className="font-hand -rotate-1 text-xl text-accent-deep md:text-2xl">
              hello, traveller &mdash;
            </p>
            <h1 className="heading-display mt-1 text-4xl text-foreground md:text-5xl">
              A Digital Atlas of Painted Journeys
            </h1>
            <p className="mt-4 max-w-md text-sm tracking-wide text-muted md:text-base">
              Click a marker to explore watercolor postcards and travel
              photography from cities around the world.
            </p>
          </PaperCard>
        </motion.div>
      </div>

      {/* Hidden fallback for no-JS */}
      <noscript>
        <GlobeFallback previews={previews} />
      </noscript>
    </section>
  );
}
