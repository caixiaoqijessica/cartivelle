export type ImageType = "photo" | "watercolor";

export interface City {
  slug: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  /** ISO date. Left out until it is confirmed. */
  visitedDate?: string;
  heroImage: string;
  /** Who took the hero photo, when it isn't Jessica's own. */
  heroCredit?: PhotoCredit;
  /** Left out until it is written: the page says "journal coming soon". */
  journal?: string;
  mapSpots: MapSpot[];
  routeStops: RouteStop[];
}

export interface PhotoCredit {
  author: string;
  /** Short licence name, e.g. "CC BY-SA 4.0". */
  license: string;
  /** The photo's page on Wikimedia Commons (credits and licence details). */
  source: string;
}

export interface MapSpot {
  id: string;
  name: string;
  lat: number;
  lng: number;
  order: number;
  /** One line about the visit, shown with the pin. */
  note?: string;
  /** ISO date of the visit, e.g. 2026-05-24. */
  date?: string;
  /** Time of day, e.g. "13:00". */
  time?: string;
}

export interface RouteStop {
  id: string;
  order: number;
  name: string;
  lat: number;
  lng: number;
  note?: string;
  imageUrl?: string;
  /** When the stop was visited, e.g. "Sun 24 May · 13:00". */
  when?: string;
}

export interface ItineraryItem {
  /** "12:14–17:46", "18:30" or a word such as "Evening". */
  time?: string;
  text: string;
}

/** One day (or part of a day) of a real trip, shown on that city's page. */
export interface ItineraryDay {
  citySlug: string;
  /** Day number within the whole trip. */
  tripDay: number;
  /** ISO date, e.g. 2026-05-24. */
  date: string;
  title: string;
  items: ItineraryItem[];
}

export interface GalleryImage {
  id: string;
  type: ImageType;
  citySlug: string;
  year: number;
  url: string;
  alt: string;
  aspectRatio: number;
}

export interface CityPreview {
  city: City;
  photos: GalleryImage[];
  watercolor: GalleryImage | null;
}

/** Supplies ("sets", "palettes", "tools") and the artist's own work ("postcards" onwards). */
export type ProductCategory =
  | "sets"
  | "palettes"
  | "tools"
  | "postcards"
  | "cards"
  | "prints"
  | "downloads";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
  tags: string[];
  /** The place a painting shows; it then appears on that city's page. */
  citySlug?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface ResolvedCartLine {
  product: Product;
  quantity: number;
  lineTotal: number;
}
