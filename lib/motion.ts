import type { Variants } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeIn = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.45, ease },
};

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease },
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease },
};

/** Soft, slightly bouncy settle: used for things that are "dropped" onto the page. */
export const settleSpring = {
  type: "spring",
  stiffness: 150,
  damping: 17,
  mass: 0.8,
} as const;

export interface RevealCustom {
  /** -1 or 1: which way a tilted element leans before it settles. */
  dir: number;
  delay: number;
}

/**
 * Variants for <Reveal>. `custom` carries direction and delay so one
 * variant set serves every item in a staggered grid.
 */
export type RevealVariant = "rise" | "tilt" | "stamp" | "slideRight";

export const revealVariants: Record<RevealVariant, Variants> = {
  rise: {
    hidden: { opacity: 0, y: 36 },
    show: (c: RevealCustom) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease, delay: c.delay },
    }),
  },
  tilt: {
    hidden: (c: RevealCustom) => ({
      opacity: 0,
      y: 64,
      rotate: c.dir * 5,
      scale: 0.94,
    }),
    show: (c: RevealCustom) => ({
      opacity: 1,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: { ...settleSpring, delay: c.delay },
    }),
  },
  stamp: {
    hidden: { opacity: 0, scale: 1.9, rotate: -22 },
    show: (c: RevealCustom) => ({
      opacity: 1,
      scale: 1,
      rotate: -8,
      transition: {
        type: "spring",
        stiffness: 280,
        damping: 15,
        delay: c.delay,
      },
    }),
  },
  slideRight: {
    hidden: { opacity: 0, x: 48 },
    show: (c: RevealCustom) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease, delay: c.delay },
    }),
  },
};
