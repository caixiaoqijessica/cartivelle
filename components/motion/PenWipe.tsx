"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface PenWipeProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds for the pen to cross the whole line. */
  duration?: number;
  delay?: number;
  /** "mount" writes immediately; "inView" waits until it scrolls into view. */
  trigger?: "mount" | "inView";
  onComplete?: () => void;
}

/**
 * Reveals its content left to right behind a soft-edged mask, so script text
 * looks like it is being written with a pen.
 */
export function PenWipe({
  children,
  className,
  duration = 1.8,
  delay = 0,
  trigger = "mount",
  onComplete,
}: PenWipeProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const edge = useMotionValue(reduce ? 110 : -12);
  const mask = useMotionTemplate`linear-gradient(90deg, #000 ${edge}%, transparent calc(${edge}% + 12%))`;
  const done = useRef(onComplete);
  done.current = onComplete;

  const go = reduce || trigger === "mount" || inView;

  useEffect(() => {
    if (!go) return;
    if (reduce) {
      edge.set(110);
      done.current?.();
      return;
    }
    const controls = animate(edge, 110, {
      duration,
      delay,
      ease: [0.45, 0.05, 0.35, 1],
      onComplete: () => done.current?.(),
    });
    return () => controls.stop();
  }, [go, reduce, duration, delay, edge]);

  return (
    <motion.span
      ref={ref}
      className={cn("inline-block", className)}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {children}
    </motion.span>
  );
}
