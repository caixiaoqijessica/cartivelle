"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ease } from "@/lib/motion";

const letter = {
  hidden: { opacity: 0, y: "0.35em", rotate: 8 },
  show: { opacity: 1, y: "0em", rotate: 0, transition: { duration: 0.5, ease } },
};

/**
 * Letters arrive one after another, as if being lettered by hand. Words stay
 * unbroken so line wrapping is unchanged. Screen readers get the plain text.
 */
export function WriteIn({
  text,
  delay = 0.15,
  stagger = 0.05,
  className,
}: {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;

  const words = text.split(" ");

  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((word, w) => (
        <span key={w} aria-hidden className="inline-block whitespace-nowrap">
          {[...word].map((char, c) => (
            <motion.span key={c} variants={letter} className="inline-block">
              {char}
            </motion.span>
          ))}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  );
}
