"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";

const WAVE =
  "M2 7 Q 9 1 16 7 T 30 7 T 44 7 T 58 7 T 72 7 T 86 7 T 98 7";

/**
 * A hand-drawn wavy line. `draw` animates it being penned when it scrolls into
 * view; the stroke is non-scaling so it stays thin when stretched to any width.
 */
export function WavyUnderline({
  className,
  draw = false,
}: {
  className?: string;
  draw?: boolean;
}) {
  const reduce = useReducedMotion();
  const animate = draw && !reduce;

  return (
    <svg
      viewBox="0 0 100 14"
      preserveAspectRatio="none"
      className={cn("block h-2.5 w-full text-accent", className)}
      fill="none"
      aria-hidden
    >
      <motion.path
        d={WAVE}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={animate ? { pathLength: 0 } : false}
        whileInView={animate ? { pathLength: 1 } : undefined}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease }}
      />
    </svg>
  );
}
