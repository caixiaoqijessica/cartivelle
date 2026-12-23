import type { Metadata } from "next";
import { getAllImages, getGalleryFilters } from "@/lib/data";
import { GalleryPageClient } from "@/components/gallery/GalleryPageClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse watercolor postcards and travel photography from Glasgow, Paris, Prague, and beyond.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const allImages = getAllImages();
  const { cities, years } = getGalleryFilters();

  return (
    <GalleryPageClient
      allImages={allImages}
      cities={cities}
      years={years}
    />
  );
}
