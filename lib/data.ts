import { cities } from "@/data/cities";
import { heroCredits } from "@/data/hero-credits";
import { getMapSpotsForCity } from "@/data/city-map-spots";
import { images } from "@/data/images";
import { trips } from "@/data/trips";
import { ukTripItinerary } from "@/data/uk-trip-2026";
import { getRouteStops } from "@/lib/route-stops";
import type { City, CityPreview, GalleryImage, ItineraryDay, TripDay } from "@/lib/types";

function withCityExtras(city: Omit<City, "mapSpots" | "routeStops">): City {
  return {
    ...city,
    heroCredit: heroCredits[city.slug],
    mapSpots: getMapSpotsForCity(city.slug),
    routeStops: getRouteStops(city.slug),
  };
}

export function getCities(): City[] {
  return cities.map(withCityExtras);
}

export function getCityBySlug(slug: string): City | undefined {
  const city = cities.find((c) => c.slug === slug);
  if (!city) return undefined;
  return withCityExtras(city);
}

export function getTripDays(citySlug: string): TripDay[] {
  return trips
    .filter((trip) => trip.citySlug === citySlug)
    .sort((a, b) => a.day - b.day);
}

/** The real itinerary days for a city, in trip order (empty for most cities). */
export function getItinerary(citySlug: string): ItineraryDay[] {
  return ukTripItinerary.filter((day) => day.citySlug === citySlug);
}

export function getImagesByCity(citySlug: string): GalleryImage[] {
  return images.filter((image) => image.citySlug === citySlug);
}

export function getImagesByCityAndType(
  citySlug: string,
  type: GalleryImage["type"]
): GalleryImage[] {
  return images.filter(
    (image) => image.citySlug === citySlug && image.type === type
  );
}

export function getAllImages(): GalleryImage[] {
  return images;
}

export function getCityPreview(citySlug: string): CityPreview | null {
  const city = getCityBySlug(citySlug);
  if (!city) return null;

  const cityImages = getImagesByCity(citySlug);
  const photos = cityImages.filter((img) => img.type === "photo").slice(0, 2);
  const watercolor =
    cityImages.find((img) => img.type === "watercolor") ?? null;

  return { city, photos, watercolor };
}

export function getAllCityPreviews(): CityPreview[] {
  return cities
    .map((city) => getCityPreview(city.slug))
    .filter((preview): preview is CityPreview => preview !== null);
}

export function getGalleryFilters(): {
  cities: { slug: string; name: string }[];
  years: number[];
} {
  // Only places with pictures, so no filter leads to an empty page.
  const cityFilters = cities
    .filter((city) => images.some((img) => img.citySlug === city.slug))
    .map((city) => ({ slug: city.slug, name: city.name }));

  const years = [...new Set(images.map((img) => img.year))].sort(
    (a, b) => b - a
  );

  return { cities: cityFilters, years };
}
