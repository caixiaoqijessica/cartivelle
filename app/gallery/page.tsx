import type { Metadata } from "next";
import { getAllImages, getGalleryFilters } from "@/lib/data";
import { GalleryPageClient } from "@/components/gallery/GalleryPageClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Jessica's own travel photography from Glasgow and Wrocław, with more places and paintings to come.",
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
