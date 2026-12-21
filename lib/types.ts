export type ImageType = "photo" | "watercolor";

export interface City {
  slug: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  visitedDate: string;
  heroImage: string;
  /** Who took the hero photo, when it isn't Jessica's own. */
  heroCredit?: PhotoCredit;
  journal: string;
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
}

export interface RouteStop {
  id: string;
  order: number;
  name: string;
  lat: number;
  lng: number;
  note?: string;
  imageUrl?: string;
}

export interface TripDay {
  citySlug: string;
  day: number;
  date: string;
  title: string;
  activities: string[];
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

export type ProductCategory = "sets" | "palettes" | "tools";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
  tags: string[];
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
