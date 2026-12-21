"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { PaperPlane } from "@/components/transition/PaperPlane";

/**
 * Reading-progress indicator that lives on the header's bottom edge: a
 * terracotta line that draws as you scroll, with a small paper plane riding
 * its tip.
 */
export function ScrollProgressPlane() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });
  const left = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-0"
    >
      <motion.div
        style={{ scaleX: progress, transformOrigin: "0% 50%" }}
        className="absolute bottom-0 left-0 h-[2px] w-full bg-accent/80"
      />
      {!reduce && (
        <motion.div
          style={{ left }}
          className="absolute bottom-[-9px] -ml-[22px] h-[14px] w-[22px] drop-shadow-sm"
        >
          <PaperPlane />
        </motion.div>
      )}
    </div>
  );
}
