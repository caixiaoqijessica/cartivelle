"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cn } from "@/lib/utils";

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

interface Phrase {
  text: string;
  outline?: boolean;
}

/**
 * One giant line of type that drifts sideways forever. Scrolling pushes it
 * faster, and scrolling up flips its direction.
 */
function MarqueeRow({
  phrases,
  baseVelocity,
  active,
  className,
}: {
  phrases: Phrase[];
  /** Percent of one copy's width per second; the sign sets the direction. */
  baseVelocity: number;
  active: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  // Four copies; wrapping across one copy's width (25%) makes it seamless.
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce || !active) return;
    const vf = velocityFactor.get();
    if (vf < 0) direction.current = -1;
    else if (vf > 0) direction.current = 1;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    moveBy += direction.current * moveBy * Math.abs(vf);
    baseX.set(baseX.get() + moveBy);
  });

  const copy = (
    <span className="flex shrink-0 items-center">
      {phrases.map((p, i) => (
        <Fragment key={i}>
          <span
            className={cn(
              "px-[0.18em]",
              p.outline ? "marquee-outline not-italic" : "italic"
            )}
          >
            {p.text}
          </span>
          <span className="px-[0.18em] text-[0.4em] text-accent not-italic">
            &#10022;
          </span>
        </Fragment>
      ))}
    </span>
  );

  return (
    <div className="flex overflow-hidden whitespace-nowrap" aria-hidden>
      <motion.div
        className={cn("flex", className)}
        style={{ x: reduce ? "-25%" : x }}
      >
        {copy}
        {copy}
        {copy}
        {copy}
      </motion.div>
    </div>
  );
}

interface CityMarqueeProps {
  name: string;
  country: string;
  visited: string;
  coords: string;
  postcard: { url: string; alt: string };
}

/**
 * Two huge rows of the city's name, country and date sliding in opposite
 * directions, with a taped postcard tucked between them that tilts as you scroll.
 */
export function CityMarquee({
  name,
  country,
  visited,
  coords,
  postcard,
}: CityMarqueeProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const near = useInView(ref, { margin: "200px 0px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-11, 7]);
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);

  return (
    <section
      ref={ref}
      aria-label={`${name}, ${country}, ${visited}`}
      className="relative overflow-hidden py-28 md:py-40"
    >
      <div className="heading-display relative flex flex-col gap-[4vw] text-[17vw] leading-[0.9] text-foreground md:text-[11vw]">
        <MarqueeRow
          active={near}
          baseVelocity={-2.2}
          phrases={[{ text: name }, { text: country, outline: true }]}
        />

        {/* the postcard sits between the rows: in front of the first, behind the second */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <motion.div
            style={reduce ? { rotate: -4 } : { rotate, y }}
            className="paper-shadow relative w-[52vw] max-w-[340px] md:w-[26vw]"
          >
            <div className="bg-note p-2.5 pb-10 md:p-3 md:pb-12">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={postcard.url}
                  alt={postcard.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 52vw, 340px"
                />
              </div>
              <p className="font-hand absolute bottom-2.5 left-4 text-lg text-accent-deep md:bottom-3 md:text-xl">
                greetings from {name}
              </p>
            </div>
            <span
              aria-hidden
              className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-accent/45"
            />
          </motion.div>
        </div>

        <MarqueeRow
          active={near}
          baseVelocity={2.2}
          className="relative z-20"
          phrases={[{ text: visited, outline: true }, { text: coords }]}
        />
      </div>
    </section>
  );
}
