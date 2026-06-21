export type ImageType = "photo" | "watercolor";

export interface City {
  slug: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  visitedDate: string;
  heroImage: string;
  journal: string;
  mapSpots: MapSpot[];
}

export interface MapSpot {
  id: string;
  name: string;
  x: number;
  y: number;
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
