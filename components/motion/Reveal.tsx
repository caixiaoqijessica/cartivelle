"use client";

import { motion, useReducedMotion } from "framer-motion";
import { revealVariants, type RevealVariant } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  /** Seconds to wait once the element scrolls into view. */
  delay?: number;
  /** Which way `tilt` leans before settling (-1 or 1). */
  dir?: number;
  className?: string;
  /** Pixels of the viewport an element must be inside before it fires. */
  margin?: string;
}

/**
 * Scroll-triggered entrance. Plays once. With reduced motion it renders a plain
 * div, so content is simply there.
 */
export function Reveal({
  children,
  variant = "rise",
  delay = 0,
  dir = 1,
  className,
  margin = "-60px",
}: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={revealVariants[variant]}
      custom={{ dir, delay }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin }}
    >
      {children}
    </motion.div>
  );
}
