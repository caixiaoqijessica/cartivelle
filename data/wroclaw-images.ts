/** Wrocław photos — semantic ids mapped to Cloudinary public IDs. */
export const wroclawPhotos = [
  {
    id: "wroclaw-museum-sztuki",
    publicId: "wroclaw_1_bdfykf",
    alt: "Museum Sztuki Mieszczańskiej, Wrocław",
    aspectRatio: 768 / 1364,
  },
  {
    id: "wroclaw-lamplighter",
    publicId: "wroclaw_2_bnjq9e",
    alt: "Lamplighter in Wrocław Old Town",
    aspectRatio: 1179 / 2088,
  },
  {
    id: "wroclaw-old-town",
    publicId: "wroclaw_3_pen0ta",
    alt: "Wrocław Old Town",
    aspectRatio: 9 / 16,
  },
  {
    id: "wroclaw-old-town-newspaper",
    publicId: "wroclaw_4_ulgqyz",
    alt: "Newspaper reader in Wrocław Old Town",
    aspectRatio: 9 / 16,
  },
  {
    id: "wroclaw-old-town-photographer",
    publicId: "wroclaw_5_hz63f9",
    alt: "Street photographer in Wrocław Old Town",
    aspectRatio: 9 / 16,
  },
  {
    id: "wroclaw-cathedral",
    publicId: "wroclaw_6_nd8bjo",
    alt: "Wrocław Cathedral",
    aspectRatio: 9 / 16,
  },
  {
    id: "wroclaw-national-museum",
    publicId: "wroclaw_7_mhrbgj",
    alt: "National Museum in Wrocław",
    aspectRatio: 9 / 16,
  },
  {
    id: "wroclaw-dwarf",
    publicId: "wroclaw_8_dz3x01",
    alt: "Wrocław dwarf statue",
    aspectRatio: 9 / 16,
  },
  {
    id: "wroclaw-old-town-performer",
    publicId: "wroclaw_9_vc0kso",
    alt: "Street performer in Wrocław Old Town",
    aspectRatio: 9 / 16,
  },
] as const;

export type WroclawPhotoId = (typeof wroclawPhotos)[number]["id"];

/** City hero + globe hover thumbnail */
export const WROCLAW_HERO_IMAGE_ID: WroclawPhotoId = "wroclaw-old-town";

export function getWroclawPhoto(imageId: string) {
  return wroclawPhotos.find((photo) => photo.id === imageId);
}

export function getWroclawPublicId(imageId: string): string | undefined {
  return getWroclawPhoto(imageId)?.publicId;
}

/** @deprecated Use wroclawPhotos — kept for imports that expect the old export name */
export const wroclawPublicIds = wroclawPhotos;

export const WROCLAW_HERO_PUBLIC_ID =
  getWroclawPublicId(WROCLAW_HERO_IMAGE_ID) ?? "wroclaw_3_pen0ta";
