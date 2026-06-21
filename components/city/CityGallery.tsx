"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { GalleryImage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ease } from "@/lib/motion";

interface CityGalleryProps {
  photos: GalleryImage[];
  watercolors: GalleryImage[];
}

type Tab = "photos" | "watercolors";

export function CityGallery({ photos, watercolors }: CityGalleryProps) {
  const [activeTab, setActiveTab] = useState<Tab>("photos");
  const images = activeTab === "photos" ? photos : watercolors;

  return (
    <section className="section-padding bg-surface">
      <div className="container-narrow">
        <SectionHeading title="Gallery" subtitle="Photos & watercolors" />

        <div className="mb-10 flex gap-2">
          {(["photos", "watercolors"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "relative rounded-full px-5 py-2 text-sm tracking-wide capitalize transition-colors duration-300",
                activeTab === tab
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              )}
            >
              {tab}
              {activeTab === tab && (
                <motion.span
                  layoutId="city-gallery-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-background shadow-sm"
                  transition={{ duration: 0.3, ease }}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {images.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4, ease }}
                className="group relative overflow-hidden rounded-xl"
                style={{ aspectRatio: image.aspectRatio }}
              >
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/10" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
