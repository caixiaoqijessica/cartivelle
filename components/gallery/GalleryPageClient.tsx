"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { GalleryImage } from "@/lib/types";
import { GalleryFilters } from "@/components/gallery/GalleryFilters";
import { MasonryGrid } from "@/components/gallery/MasonryGrid";
import { Lightbox } from "@/components/gallery/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/motion";

interface GalleryPageClientProps {
  allImages: GalleryImage[];
  cities: { slug: string; name: string }[];
  years: number[];
}

export function GalleryPageClient({
  allImages,
  cities,
  years,
}: GalleryPageClientProps) {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const hasWatercolors = allImages.some((image) => image.type === "watercolor");

  const filteredImages = useMemo(() => {
    return allImages.filter((image) => {
      if (selectedCity && image.citySlug !== selectedCity) return false;
      if (selectedYear && image.year !== selectedYear) return false;
      return true;
    });
  }, [allImages, selectedCity, selectedYear]);

  return (
    <div className="pt-16">
      <section className="section-padding">
        <div className="container-narrow">
          <motion.div {...fadeInUp}>
            <SectionHeading
              title="Gallery"
              subtitle={hasWatercolors ? "Watercolors & photography" : "Photography"}
              align="center"
            />
          </motion.div>

          <motion.div {...fadeInUp} className="mb-12">
            <GalleryFilters
              cities={cities}
              years={years}
              selectedCity={selectedCity}
              selectedYear={selectedYear}
              onCityChange={setSelectedCity}
              onYearChange={setSelectedYear}
            />
          </motion.div>

          <MasonryGrid
            images={filteredImages}
            onImageClick={(index) => setLightboxIndex(index)}
          />

          <p className="font-hand mt-16 text-center text-2xl text-accent-deep">
            more photos and paintings on the way
          </p>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={filteredImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
