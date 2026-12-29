/**
 * What the shop sells: files to download, never anything to print, pack or post.
 *
 * A product goes on sale once it has both a price and a link to buy it from the service
 * that handles the payment, the tax and the download. Until then it's shown as coming.
 */
export interface Download {
  title: string;
  note: string;
  /** Shown as written, e.g. "S$6" or "Pay what you want, from S$5". */
  price?: string;
  buyUrl?: string;
}

export const downloads: Download[] = [
  {
    title: "Sticker packs",
    note: "Cats, alleys and tiny shopfronts with transparent backgrounds, for your digital notebook.",
  },
  {
    title: "Painting collections",
    note: "A set of my paintings as large 4K files. Pay what you want.",
  },
  {
    title: "A travel journal",
    note: "A notebook template with painted pages, for your tablet.",
  },
  {
    title: "Calendars",
    note: "A year of places from this atlas.",
  },
];

export function isOnSale(item: Download): boolean {
  return Boolean(item.price && item.buyUrl);
}
