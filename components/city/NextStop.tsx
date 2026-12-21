"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { PaperPlane } from "@/components/transition/PaperPlane";
import { Reveal } from "@/components/motion/Reveal";
import { ease } from "@/lib/motion";

interface NextStopProps {
  slug: string;
  name: string;
  country: string;
  image: string;
}

/** Big "next stop" card at the end of a story; boards the paper plane to the next city. */
export function NextStop({ slug, name, country, image }: NextStopProps) {
  const reduce = useReducedMotion();
  const [focused, setFocused] = useState(false);

  return (
    <section className="pt-8 pb-24 md:pb-32">
      <div className="container-narrow">
        <Reveal variant="rise">
          <TransitionLink
            slug={slug}
            label={name}
            className="group relative block border-y border-border py-12 md:py-16"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          >
            <motion.div
              initial="rest"
              animate={focused ? "hover" : "rest"}
              whileHover="hover"
              className="grid items-center gap-10 md:grid-cols-[1fr_auto]"
            >
              <div className="min-w-0">
                <p className="font-hand -rotate-1 text-2xl text-accent-deep">
                  next stop
                </p>
                <p className="heading-display mt-2 flex items-baseline gap-4 text-[clamp(3rem,9vw,8rem)] leading-[0.95] text-foreground">
                  <motion.span
                    variants={{ rest: { x: 0 }, hover: { x: reduce ? 0 : 14 } }}
                    transition={{ duration: 0.5, ease }}
                  >
                    {name}
                  </motion.span>
                  <motion.span
                    aria-hidden
                    className="text-[0.45em] text-accent"
                    variants={{
                      rest: { x: 0, opacity: 0.5 },
                      hover: { x: reduce ? 0 : 26, opacity: 1 },
                    }}
                    transition={{ duration: 0.5, ease }}
                  >
                    &rarr;
                  </motion.span>
                </p>
                <p className="label-mono mt-4 text-muted">
                  {country}
                  <span className="mx-2 text-accent">&middot;</span>
                  board the next flight
                </p>
              </div>

              <div className="relative mx-auto h-44 w-40 md:mx-0 md:h-52 md:w-48">
                {/* postcard of the next city */}
                <motion.div
                  className="paper-shadow absolute inset-0"
                  variants={{
                    rest: { rotate: 4, y: 0 },
                    hover: { rotate: reduce ? 4 : -2, y: reduce ? 0 : -8 },
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                >
                  <div className="h-full bg-note p-2 pb-8">
                    <div className="relative h-full overflow-hidden">
                      <Image
                        src={image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="192px"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* the plane, which takes off on hover */}
                <motion.div
                  aria-hidden
                  className="absolute -top-8 -left-14 h-16 w-24 drop-shadow-md md:-left-20 md:h-20 md:w-28"
                  variants={{
                    rest: { x: 0, y: 0, rotate: -8 },
                    hover: reduce
                      ? { x: 0, y: 0, rotate: -8 }
                      : { x: 34, y: -22, rotate: -18 },
                  }}
                  transition={{ type: "spring", stiffness: 160, damping: 14 }}
                >
                  <PaperPlane />
                </motion.div>
              </div>
            </motion.div>
          </TransitionLink>
        </Reveal>
      </div>
    </section>
  );
}
