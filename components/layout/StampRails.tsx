"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Stamp, stampIconNames } from "@/components/ui/StampIcons";

const captions = ["VIA AIR", "GLASGOW", "PRAGUE", "PARIS", "WROCŁAW", "POST", "NO. 1"];
const rotations = [-3, 2, -1.5, 3, -2, 1, -3.5, 2.5];
const COUNT = 16;

function Rail({ side }: { side: "left" | "right" }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  // The two rails drift in opposite directions as the page scrolls.
  const target = side === "left" ? [0, -360] : [-360, 0];
  const raw = useTransform(scrollYProgress, [0, 1], target);
  const y = useSpring(raw, { stiffness: 90, damping: 24, mass: 0.4 });

  const offset = side === "left" ? 0 : 3;

  return (
    <div
      aria-hidden
      className={`stamp-rail pointer-events-none fixed top-16 bottom-0 z-10 hidden w-[72px] overflow-hidden xl:block ${
        side === "left" ? "left-4" : "right-4"
      }`}
    >
      <motion.div
        style={reduce ? undefined : { y }}
        className="flex flex-col gap-5 pt-6"
      >
        {Array.from({ length: COUNT }).map((_, i) => {
          const n = i + offset;
          return (
            <div
              key={i}
              style={{ transform: `rotate(${rotations[n % rotations.length]}deg)` }}
              className={i % 3 === 0 ? "text-accent" : "text-accent/55"}
            >
              <Stamp
                name={stampIconNames[n % stampIconNames.length]}
                caption={captions[n % captions.length]}
              />
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

/** Decorative stamp columns that sit on the charcoal desk beside the paper sheet. */
export function StampRails() {
  return (
    <>
      <Rail side="left" />
      <Rail side="right" />
    </>
  );
}
