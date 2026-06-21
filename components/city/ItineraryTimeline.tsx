"use client";

import { motion } from "framer-motion";
import type { TripDay } from "@/lib/types";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate } from "@/lib/utils";

interface ItineraryTimelineProps {
  days: TripDay[];
}

export function ItineraryTimeline({ days }: ItineraryTimelineProps) {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <SectionHeading title="Itinerary" subtitle="Day by day" />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-60px" }}
          className="relative space-y-0"
        >
          <div className="absolute top-0 bottom-0 left-[19px] w-px bg-border md:left-[23px]" />

          {days.map((day) => (
            <motion.article
              key={day.day}
              variants={staggerItem}
              className="relative pb-12 pl-12 md:pl-16"
            >
              <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background md:h-12 md:w-12">
                <span className="text-xs font-medium text-accent md:text-sm">
                  {day.day}
                </span>
              </div>

              <div className="rounded-xl border border-border/60 bg-surface/50 p-6 transition-shadow duration-300 hover:shadow-sm">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="heading-display text-xl text-foreground md:text-2xl">
                    {day.title}
                  </h3>
                  <time className="text-xs tracking-wide text-muted">
                    {formatDate(day.date)}
                  </time>
                </div>

                <ul className="mt-4 space-y-2">
                  {day.activities.map((activity, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed text-muted md:text-base"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
