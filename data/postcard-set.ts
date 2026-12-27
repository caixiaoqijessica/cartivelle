/**
 * The first thing the shop will sell: one set of five printed postcards.
 *
 * The listing (price and "Buy" link) stays hidden until `open` is true. Before opening,
 * fill in the price and the Stripe Payment Link, and add the real card pictures.
 */
export interface PostcardSet {
  open: boolean;
  /** Shown as written, e.g. "S$18". */
  price?: string;
  /** Stripe Payment Link; Stripe takes the address and the payment. */
  buyUrl?: string;
  /** Pictures of the five cards. A drawn postcard shows until there are some. */
  images: { url: string; alt: string }[];
}

export const postcardSet: PostcardSet = {
  open: false,
  images: [],
};

/** Only a finished listing can go on sale, even if `open` is switched on early. */
export function isPostcardSetOnSale(set: PostcardSet): boolean {
  return set.open && Boolean(set.price && set.buyUrl) && set.images.length > 0;
}
