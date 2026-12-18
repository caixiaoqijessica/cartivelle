"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { StampIcon } from "@/components/ui/StampIcons";
import { cn } from "@/lib/utils";

/**
 * The journal's opening line set huge. The section is tall and its content
 * sticky, so the words ink in one by one as you scroll through it.
 */
export function CityStatement({ text }: { text: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useTransform(scrollYProgress, [0.04, 0.82], [0, 1]);
  const rule = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);
  const spin = useTransform(scrollYProgress, [0, 1], [-30, 60]);

  return (
    <section
      ref={ref}
      className={cn("relative", reduce ? "py-32" : "h-[230vh]")}
    >
      <div
        className={cn(
          "flex items-center",
          !reduce && "sticky top-0 h-dvh"
        )}
      >
        <div className="container-narrow relative">
          <motion.div
            aria-hidden
            style={reduce ? undefined : { rotate: spin }}
            className="absolute -top-16 right-6 h-20 w-20 text-accent/60 md:-top-20 md:h-28 md:w-28"
          >
            <StampIcon name="compass" />
          </motion.div>

          <p className="font-hand mb-6 -rotate-1 text-2xl text-accent-deep">
            field notes, page one
          </p>
          <blockquote className="heading-display max-w-5xl text-[clamp(2rem,5.4vw,5rem)] leading-[1.06] text-foreground">
            <ScrollWords text={text} progress={progress} />
          </blockquote>
          <div className="mt-10 flex items-center gap-4">
            <motion.span
              aria-hidden
              style={reduce ? undefined : { scaleX: rule }}
              className="h-px w-24 origin-left bg-accent"
            />
            <span className="label-mono text-muted">from the journal</span>
          </div>
        </div>
      </div>
    </section>
  );
}
