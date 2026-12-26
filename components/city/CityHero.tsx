"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import type { City } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { formatCoords } from "@/lib/story";
import { ease, settleSpring } from "@/lib/motion";
import { PaperCard } from "@/components/ui/PaperCard";
import { WriteIn } from "@/components/motion/WriteIn";
import { usePageArrived } from "@/components/transition/PageTransitionProvider";

interface CityHeroProps {
  city: City;
}

export function CityHero({ city }: CityHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const arrived = usePageArrived();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The photo sinks and zooms; the note lifts away faster, so they separate.
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const noteY = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);
  const noteTilt = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  const show = arrived || reduce;

  return (
    <section
      ref={ref}
      className="relative h-[92dvh] min-h-[520px] overflow-hidden"
    >
      <motion.div
        style={reduce ? undefined : { scale: imageScale, y: imageY }}
        className="absolute inset-0 origin-top"
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.12, filter: "blur(8px)" }}
          animate={show ? { scale: 1, filter: "blur(0px)" } : undefined}
          transition={{ duration: 1.6, ease }}
        >
          <Image
            src={city.heroImage}
            alt={`${city.name}, ${city.country}`}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </motion.div>

      <div className="relative flex h-full items-end">
        <motion.div
          style={reduce ? undefined : { y: noteY, rotate: noteTilt }}
          className="container-narrow w-full pb-16 md:pb-24"
        >
          <motion.div
            className="inline-block max-w-full"
            initial={reduce ? false : { opacity: 0, y: 60, rotate: 5 }}
            animate={show ? { opacity: 1, y: 0, rotate: -1.5 } : undefined}
            transition={{ ...settleSpring, delay: 0.2 }}
          >
            <PaperCard tape className="inline-block max-w-full">
              <p className="label-mono text-muted">
                {city.country}{" "}
                <span className="mx-1 text-accent">&middot;</span>{" "}
                {formatCoords(city.lat, city.lng)}
              </p>
              <h1 className="heading-display mt-1 text-5xl text-foreground md:text-6xl lg:text-7xl">
                {show ? (
                  <WriteIn text={city.name} delay={0.45} stagger={0.06} />
                ) : (
                  <span className="invisible">{city.name}</span>
                )}
              </h1>
              <motion.p
                className="font-hand mt-2 text-xl text-accent-deep"
                initial={reduce ? false : { opacity: 0, x: -8 }}
                animate={show ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.6, ease, delay: 0.9 }}
              >
                {city.visitedDate
                  ? `visited ${formatDate(city.visitedDate)}`
                  : "journal coming soon"}
              </motion.p>
            </PaperCard>
          </motion.div>
        </motion.div>
      </div>

      {city.heroCredit && (
        <p className="label-mono absolute right-3 bottom-2 z-10 max-w-[calc(100%-1.5rem)] truncate text-[0.6rem] tracking-[0.08em] text-muted normal-case md:right-6">
          <a
            href={city.heroCredit.source}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent-deep"
          >
            Photo: {city.heroCredit.author} &middot; {city.heroCredit.license}{" "}
            &middot; Wikimedia Commons
          </a>
        </p>
      )}

      {/* hand-lettered scroll hint, gone after the first bit of scrolling */}
      <motion.div
        aria-hidden
        style={{ opacity: hintOpacity }}
        className="absolute right-6 bottom-10 hidden flex-col items-center gap-1 text-accent-deep md:flex"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={show ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="flex flex-col items-center gap-1"
        >
          <span className="font-hand text-lg">scroll to unfold</span>
          <motion.svg
            viewBox="0 0 20 32"
            className="h-8 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M10 2c-1 8 1 16 0 26M4 22l6 7 6-7" />
          </motion.svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
