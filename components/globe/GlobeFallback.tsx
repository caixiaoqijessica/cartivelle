"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { CityPreview } from "@/lib/types";
import { fadeInUp } from "@/lib/motion";
import { TransitionLink } from "@/components/transition/TransitionLink";

interface GlobeFallbackProps {
  previews: CityPreview[];
}

export function GlobeFallback({ previews }: GlobeFallbackProps) {
  return (
    <div className="container-narrow grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-3">
      {previews.map((preview, index) => (
        <motion.div key={preview.city.slug} {...fadeInUp} transition={{ delay: index * 0.1 }}>
          <TransitionLink
            slug={preview.city.slug}
            label={preview.city.name}
            className="group block overflow-hidden rounded-2xl border border-border bg-surface transition-shadow duration-300 hover:shadow-lg"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={preview.city.heroImage}
                alt={preview.city.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-5">
              <h3 className="heading-display text-2xl text-foreground">
                {preview.city.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{preview.city.country}</p>
            </div>
          </TransitionLink>
        </motion.div>
      ))}
    </div>
  );
}
