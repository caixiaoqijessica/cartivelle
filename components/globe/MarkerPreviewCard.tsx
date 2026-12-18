"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { CityPreview } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface MarkerPreviewCardProps {
  preview: CityPreview;
}

/** Taped paper note that pops up over a hovered pin. */
export function MarkerPreviewCard({ preview }: MarkerPreviewCardProps) {
  const { city } = preview;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, rotate: -8, y: 12 }}
      animate={{ opacity: 1, scale: 1, rotate: -2, y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      style={{ transformOrigin: "50% 100%" }}
      className="paper-shadow pointer-events-none relative w-52"
    >
      <div className="torn-edge bg-note px-3 pt-3 pb-4">
        <div className="relative mb-2 h-28 overflow-hidden">
          <Image
            src={city.heroImage}
            alt={`${city.name} preview`}
            fill
            className="object-cover"
            sizes="208px"
          />
        </div>
        <p className="heading-display text-xl leading-tight text-foreground">
          {city.name}
        </p>
        <p className="label-mono mt-0.5 text-muted">
          {city.country} &middot; {formatDate(city.visitedDate)}
        </p>
        <p className="font-hand mt-1 text-base text-accent-deep">
          click to fly there &rarr;
        </p>
      </div>
      <span
        aria-hidden
        className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-3 bg-accent/45"
      />
    </motion.div>
  );
}
