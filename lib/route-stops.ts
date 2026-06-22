import { getMapSpotsForCity } from "@/data/city-map-spots";
import {
  wroclawRouteImageBySpot,
  wroclawRouteNotes,
} from "@/data/wroclaw-route";
import { getWroclawPublicId } from "@/data/wroclaw-images";
import { trips } from "@/data/trips";
import { images } from "@/data/images";
import { cloudinaryUrl } from "@/lib/cloudinary";
import type { RouteStop } from "@/lib/types";

function getActivityNotes(citySlug: string): string[] {
  return trips
    .filter((trip) => trip.citySlug === citySlug)
    .sort((a, b) => a.day - b.day)
    .flatMap((trip) => trip.activities)
    .slice(0, 4);
}

function getGalleryPhotoUrls(citySlug: string): string[] {
  return images
    .filter((img) => img.citySlug === citySlug && img.type === "photo")
    .slice(0, 4)
    .map((img) => img.url);
}

function getStopImageUrl(
  citySlug: string,
  spotId: string,
  index: number
): string | undefined {
  if (citySlug === "wroclaw") {
    const imageId = wroclawRouteImageBySpot[spotId];
    const publicId = imageId ? getWroclawPublicId(imageId) : undefined;
    if (publicId) {
      return cloudinaryUrl(publicId, { width: 320 });
    }
  }

  const photos = getGalleryPhotoUrls(citySlug);
  return photos[index];
}

function getStopNote(
  citySlug: string,
  spotId: string,
  spotName: string,
  index: number
): string {
  if (citySlug === "wroclaw" && wroclawRouteNotes[spotId]) {
    return wroclawRouteNotes[spotId];
  }
  const notes = getActivityNotes(citySlug);
  return notes[index] ?? spotName;
}

export function getRouteStops(citySlug: string): RouteStop[] {
  const spots = getMapSpotsForCity(citySlug);

  return spots.map((spot, index) => ({
    id: spot.id,
    order: spot.order,
    name: spot.name,
    lat: spot.lat,
    lng: spot.lng,
    note: getStopNote(citySlug, spot.id, spot.name, index),
    imageUrl: getStopImageUrl(citySlug, spot.id, index),
  }));
}
