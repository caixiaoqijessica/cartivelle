"use client";

import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1.5 / total);
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  const y = useTransform(progress, [start, end], [6, 0]);

  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

/**
 * Text whose words ink in one after another as `progress` goes 0 -> 1
 * (pass a scroll progress MotionValue). Reduced motion: fully inked.
 */
export function ScrollWords({
  text,
  progress,
  className,
}: {
  text: string;
  progress: MotionValue<number>;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;

  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span className={className} aria-label={text}>
      <span aria-hidden>
        {words.map((word, i) => (
          <Word
            key={i}
            word={word}
            index={i}
            total={words.length}
            progress={progress}
          />
        ))}
      </span>
    </span>
  );
}
