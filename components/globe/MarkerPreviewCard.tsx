"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { CityPreview } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface MarkerPreviewCardProps {
  preview: CityPreview;
  /** The card hangs below the pin (near the top of the screen) instead of above it. */
  below?: boolean;
  /** Fly the globe to this city (same as clicking its pin). */
  onFly: () => void;
}

/** Taped paper note that pops up by a hovered pin; click it to fly there. */
export function MarkerPreviewCard({ preview, below = false, onFly }: MarkerPreviewCardProps) {
  const { city } = preview;

  return (
    <motion.button
      type="button"
      onClick={onFly}
      aria-label={`Fly to ${city.name}`}
      initial={{ opacity: 0, scale: 0.7, rotate: -8, y: below ? -12 : 12 }}
      animate={{ opacity: 1, scale: 1, rotate: -2, y: 0 }}
      whileHover={{ rotate: 0, scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      style={{ transformOrigin: below ? "50% 0%" : "50% 100%" }}
      className="paper-shadow group relative block w-52 cursor-pointer text-left"
    >
      <div className="torn-edge bg-note px-3 pt-3 pb-4">
        <div className="relative mb-2 h-28 overflow-hidden">
          <Image
            src={city.heroImage}
            alt=""
            fill
            className="object-cover"
            sizes="208px"
          />
        </div>
        <p className="heading-display text-xl leading-tight text-foreground">
          {city.name}
        </p>
        <p className="label-mono mt-0.5 text-muted">
          {city.country}
          {city.visitedDate && <> &middot; {formatDate(city.visitedDate)}</>}
        </p>
        <p className="font-hand mt-1 text-base text-accent-deep underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent">
          click to fly there &rarr;
        </p>
      </div>
      <span
        aria-hidden
        className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-3 bg-accent/45"
      />
    </motion.button>
  );
}
