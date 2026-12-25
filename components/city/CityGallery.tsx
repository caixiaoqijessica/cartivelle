"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { GalleryImage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ease } from "@/lib/motion";

interface CityGalleryProps {
  cityName: string;
  photos: GalleryImage[];
  watercolors: GalleryImage[];
}

type Tab = "all" | "photos" | "watercolors";

/**
 * Where each print lands in the collage (12-column grid on md+), how far it
 * drifts with scroll (px, sign = direction) and how much it's tilted.
 * Cycles for longer galleries.
 */
const SLOTS = [
  // three to a row, staggered up and down
  { col: "md:col-span-4 md:col-start-1", shift: "md:mt-0", drift: 70, tilt: -3 },
  { col: "md:col-span-3 md:col-start-6", shift: "md:mt-28", drift: -50, tilt: 2.5 },
  { col: "md:col-span-3 md:col-start-10", shift: "md:mt-6", drift: 110, tilt: 1.5 },
  { col: "md:col-span-3 md:col-start-2", shift: "md:mt-10", drift: 40, tilt: -2 },
  { col: "md:col-span-4 md:col-start-6", shift: "md:-mt-4", drift: -80, tilt: -1.5 },
  { col: "md:col-span-3 md:col-start-10", shift: "md:mt-24", drift: 55, tilt: 3 },
] as const;

function CollagePrint({
  image,
  index,
  cityName,
}: {
  image: GalleryImage;
  index: number;
  cityName: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const slot = SLOTS[index % SLOTS.length];
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [slot.drift, -slot.drift]);
  // Washed-out at the edges of the screen, full colour through the middle.
  const gray = useTransform(scrollYProgress, [0.1, 0.4, 0.68, 1], [0.9, 0, 0, 0.7]);
  const filter = useMotionTemplate`grayscale(${gray})`;
  const number = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={ref}
      className={cn(
        "w-[82%] md:ml-0 md:w-auto",
        index % 2 === 1 && "ml-auto",
        slot.col,
        slot.shift
      )}
    >
      {/* Cap tall prints at roughly three quarters of the screen height. */}
      <motion.div
        className={cn("w-full", index % 2 === 1 && "ml-auto")}
        style={{
          y: reduce ? 0 : y,
          maxWidth: `calc(70vh * ${image.aspectRatio.toFixed(4)} + 1.5rem)`,
        }}
      >
        <Reveal variant="tilt" dir={index % 2 ? 1 : -1} delay={0.05}>
          <motion.figure
            className="paper-shadow relative bg-note p-2.5 pb-11 md:p-3 md:pb-12"
            style={{ rotate: slot.tilt }}
            whileHover={reduce ? undefined : { rotate: 0, scale: 1.03, y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <motion.div
              className="relative overflow-hidden"
              style={{
                aspectRatio: image.aspectRatio,
                filter: reduce ? undefined : filter,
              }}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 82vw, 40vw"
              />
            </motion.div>
            <figcaption className="absolute inset-x-3 bottom-3 flex items-baseline justify-between gap-2 md:inset-x-4 md:bottom-4">
              <span className="label-mono text-muted">
                {cityName} &middot; {image.year}
              </span>
              <span className="font-hand text-base text-accent-deep">
                {image.type === "watercolor" ? "watercolor" : `no. ${number}`}
              </span>
            </figcaption>
            <span
              aria-hidden
              className={cn(
                "absolute -top-3 h-6 w-20 bg-accent/45",
                index % 2 ? "right-6 rotate-6" : "left-6 -rotate-6"
              )}
            />
          </motion.figure>
        </Reveal>
      </motion.div>
    </div>
  );
}

export function CityGallery({ cityName, photos, watercolors }: CityGalleryProps) {
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const tabs: Tab[] =
    photos.length > 0 && watercolors.length > 0
      ? ["all", "photos", "watercolors"]
      : [];
  const images =
    activeTab === "photos"
      ? photos
      : activeTab === "watercolors"
        ? watercolors
        : [...photos, ...watercolors];

  if (photos.length + watercolors.length === 0) return null;

  return (
    <section className="section-padding text-chalk">
      <div className="container-narrow">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            tone="ink"
            title="Gallery"
            subtitle={
              watercolors.length === 0
                ? "Photos"
                : photos.length === 0
                  ? "Watercolors"
                  : "Photos & watercolors"
            }
          />
          <p className="label-mono -mt-8 mb-10 text-chalk-muted md:mt-0 md:mb-12">
            {images.length} {images.length === 1 ? "print" : "prints"} from{" "}
            {cityName}
          </p>
        </div>

        {tabs.length > 0 && (
          <div className="mb-14 flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative rounded-full px-5 py-2 text-sm tracking-wide capitalize transition-colors duration-300",
                  activeTab === tab
                    ? "text-ink"
                    : "text-chalk-muted hover:text-chalk"
                )}
              >
                <span className="relative z-10">{tab}</span>
                {activeTab === tab && (
                  <motion.span
                    layoutId="city-gallery-tab"
                    className="absolute inset-0 rounded-full bg-chalk"
                    transition={{ duration: 0.3, ease }}
                  />
                )}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
            className="flex flex-col gap-12 md:grid md:grid-cols-12 md:gap-x-8 md:gap-y-14"
          >
            {images.map((image, index) => (
              <CollagePrint
                key={image.id}
                image={image}
                index={index}
                cityName={cityName}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
