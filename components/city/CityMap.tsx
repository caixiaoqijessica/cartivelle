"use client";

import { motion } from "framer-motion";
import type { MapSpot } from "@/lib/types";
import { fadeInUp } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CityMapProps {
  cityName: string;
  spots: MapSpot[];
}

export function CityMap({ cityName, spots }: CityMapProps) {
  return (
    <section className="section-padding bg-surface">
      <div className="container-narrow">
        <SectionHeading title="Map" subtitle={`Exploring ${cityName}`} />

        <motion.div {...fadeInUp} className="relative mx-auto max-w-2xl">
          <svg
            viewBox="0 0 100 70"
            className="w-full rounded-2xl border border-border bg-background p-4"
            aria-label={`Stylized map of ${cityName}`}
          >
            {/* Abstract city silhouette */}
            <path
              d="M10 55 Q15 45 20 50 T30 48 T40 52 T50 45 T60 50 T70 42 T80 48 T90 44 L90 65 L10 65 Z"
              fill="var(--color-border)"
              opacity={0.5}
            />
            <path
              d="M15 50 Q25 35 35 40 T55 38 T75 32 T85 36"
              fill="none"
              stroke="var(--color-muted-light)"
              strokeWidth="0.5"
              strokeDasharray="2 2"
            />

            {spots.map((spot, index) => (
              <g key={spot.id}>
                <motion.circle
                  cx={spot.x}
                  cy={spot.y}
                  r="2"
                  fill="var(--color-accent)"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                />
                <motion.circle
                  cx={spot.x}
                  cy={spot.y}
                  r="4"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="0.3"
                  opacity={0.4}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.1, duration: 0.4 }}
                />
                <text
                  x={spot.x}
                  y={spot.y - 4}
                  textAnchor="middle"
                  className="fill-foreground text-[3px] font-medium"
                >
                  {spot.name}
                </text>
              </g>
            ))}
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
