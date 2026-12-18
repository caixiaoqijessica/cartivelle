"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { City } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { PaperCard } from "@/components/ui/PaperCard";

interface CityHeroProps {
  city: City;
}

export function CityHero({ city }: CityHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section ref={ref} className="relative h-[70vh] min-h-[480px] overflow-hidden">
      <motion.div style={{ y, opacity }} className="absolute inset-0">
        <Image
          src={city.heroImage}
          alt={`${city.name}, ${city.country}`}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </motion.div>

      <div className="relative flex h-full items-end">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="container-narrow pb-12 md:pb-16"
        >
          <PaperCard tape rotate={-1} className="inline-block max-w-full">
            <p className="label-mono text-muted">{city.country}</p>
            <h1 className="heading-display mt-1 text-5xl text-foreground md:text-6xl lg:text-7xl">
              {city.name}
            </h1>
            <p className="font-hand mt-2 text-xl text-accent-deep">
              visited {formatDate(city.visitedDate)}
            </p>
          </PaperCard>
        </motion.div>
      </div>
    </section>
  );
}
