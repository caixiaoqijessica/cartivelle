import type { GalleryImage } from "@/lib/types";
import { wroclawPhotos } from "@/data/wroclaw-images";
import { cloudinaryUrl } from "@/lib/cloudinary";

// Only Jessica's own photos and paintings go here, never stand-ins. A place with none
// has no gallery section on its page and isn't listed in the gallery filters.

const glasgowImages: GalleryImage[] = [
  {
    id: "glasgow-kelvingrove-park",
    type: "photo",
    citySlug: "glasgow",
    year: 2024,
    url: "/Glasgow%20Kelvingrove%20Park/IMG_0747.png",
    alt: "A figure sketch held up in Kelvingrove Park, Glasgow",
    aspectRatio: 1984 / 3527,
  },
];

const wroclawImages: GalleryImage[] = wroclawPhotos.map((item) => ({
  id: item.id,
  type: "photo" as const,
  citySlug: "wroclaw",
  year: 2024,
  url: cloudinaryUrl(item.publicId, { width: 1200 }),
  alt: item.alt,
  aspectRatio: item.aspectRatio,
}));

export const images: GalleryImage[] = [...glasgowImages, ...wroclawImages];
