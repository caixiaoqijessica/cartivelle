import type { GalleryImage } from "@/lib/types";
import { wroclawPhotos, WROCLAW_HERO_PUBLIC_ID } from "@/data/wroclaw-images";
import { cloudinaryUrl } from "@/lib/cloudinary";

const glasgowPhoto = "/Glasgow%20Kelvingrove%20Park/IMG_0747.png";

const wroclawImages: GalleryImage[] = wroclawPhotos.map((item) => ({
  id: item.id,
  type: "photo" as const,
  citySlug: "wroclaw",
  year: 2024,
  url: cloudinaryUrl(item.publicId, { width: 1200 }),
  alt: item.alt,
  aspectRatio: item.aspectRatio,
}));

function cityImages(
  slug: string,
  year: number,
  overrides?: Partial<Record<string, string>>
): GalleryImage[] {
  const photo = (n: number, alt: string, ratio: number): GalleryImage => ({
    id: `${slug}-photo-${n}`,
    type: "photo",
    citySlug: slug,
    year,
    url:
      overrides?.[`photo-${n}`] ??
      `https://picsum.photos/seed/${slug}-photo-${n}/800/600`,
    alt,
    aspectRatio: ratio,
  });

  const wc = (n: number, alt: string, ratio: number): GalleryImage => ({
    id: `${slug}-wc-${n}`,
    type: "watercolor",
    citySlug: slug,
    year,
    url:
      overrides?.[`wc-${n}`] ??
      `https://picsum.photos/seed/${slug}-wc-${n}/600/800`,
    alt,
    aspectRatio: ratio,
  });

  return [
    photo(1, `${slug} travel photograph`, 4 / 3),
    photo(2, `${slug} street scene`, 4 / 5),
    wc(1, `Watercolor postcard of ${slug}`, 3 / 4),
    wc(2, `Watercolor study from ${slug}`, 1),
  ];
}

export const images: GalleryImage[] = [
  ...cityImages("glasgow", 2024, {
    "photo-1": glasgowPhoto,
    "photo-2": glasgowPhoto,
  }),
  ...cityImages("edinburgh", 2026),
  ...cityImages("aberdeen", 2024),
  ...cityImages("oban", 2024),
  ...cityImages("leeds", 2026),
  ...cityImages("manchester", 2024),
  ...cityImages("haworth", 2026),
  ...cityImages("york", 2026),
  ...cityImages("knaresborough", 2026),
  ...cityImages("highlands", 2026),
  ...cityImages("london", 2026),
  ...cityImages("oxford", 2026),
  ...cityImages("cotswolds", 2026),
  ...cityImages("dublin", 2024),
  ...cityImages("galway", 2024),
  ...cityImages("paris", 2023),
  ...cityImages("colmar", 2023),
  ...cityImages("copenhagen", 2024),
  ...cityImages("malmo", 2024),
  ...cityImages("prague", 2024),
  ...cityImages("vienna", 2024),
  ...cityImages("krakow", 2024),
  ...wroclawImages,
  ...cityImages("kyoto", 2024),
  ...cityImages("nara", 2024),
  ...cityImages("nagoya", 2024),
  ...cityImages("tokyo", 2024),
  ...cityImages("singapore", 2024),
  ...cityImages("ho-chi-minh", 2024),
  ...cityImages("hanoi", 2024),
  ...cityImages("beijing", 2025),
  ...cityImages("shanghai", 2025),
  ...cityImages("hangzhou", 2025),
  ...cityImages("fuzhou", 2025),
  ...cityImages("nanjing", 2025),
  ...cityImages("los-angeles", 2024),
  ...cityImages("las-vegas", 2024),
  ...cityImages("new-york", 2024),
  ...cityImages("tenerife", 2024),
  ...cityImages("perth", 2024),
  ...cityImages("grand-canyon", 2024),
  ...cityImages("antelope-canyon", 2024),
  ...cityImages("dubai", 2024),
  ...cityImages("abu-dhabi", 2024),
];
