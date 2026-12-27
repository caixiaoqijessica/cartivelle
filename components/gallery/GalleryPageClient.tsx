"use client";

import { useMemo, useState } from "react";
import type { GalleryImage } from "@/lib/types";
import { GalleryFilters } from "@/components/gallery/GalleryFilters";
import { MasonryGrid } from "@/components/gallery/MasonryGrid";
import { Lightbox } from "@/components/gallery/Lightbox";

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

  const cityNames = useMemo(
    () => Object.fromEntries(cities.map((city) => [city.slug, city.name])),
    [cities]
  );

  const filteredImages = useMemo(() => {
    return allImages.filter((image) => {
      if (selectedCity && image.citySlug !== selectedCity) return false;
      if (selectedYear && image.year !== selectedYear) return false;
      return true;
    });
  }, [allImages, selectedCity, selectedYear]);

  return (
    <div className="pt-16">
      <section className="pt-12 pb-20 md:pt-16 md:pb-28">
        <div className="container-narrow">
          <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="heading-display text-5xl text-foreground md:text-6xl">Gallery</h1>
              <p className="mt-3 text-muted">
                {hasWatercolors ? "Photos and watercolours" : "Photos"} from the places in this atlas.
              </p>
            </div>
            <GalleryFilters
              cities={cities}
              years={years}
              selectedCity={selectedCity}
              selectedYear={selectedYear}
              onCityChange={setSelectedCity}
              onYearChange={setSelectedYear}
            />
          </div>

          <MasonryGrid
            images={filteredImages}
            cityNames={cityNames}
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
          cityNames={cityNames}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
