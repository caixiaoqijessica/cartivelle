import { getMapSpotsForCity } from "@/data/city-map-spots";
import {
  wroclawRouteImageBySpot,
  wroclawRouteNotes,
} from "@/data/wroclaw-route";
import { getWroclawPublicId } from "@/data/wroclaw-images";
import { trips } from "@/data/trips";
import { images } from "@/data/images";
import { cloudinaryUrl } from "@/lib/cloudinary";
import type { MapSpot, RouteStop } from "@/lib/types";
import { formatDayShort } from "@/lib/utils";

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

/** "Sun 24 May · 13:00" for pins from a real trip. */
function getStopWhen(spot: MapSpot): string | undefined {
  if (!spot.date) return undefined;
  const day = formatDayShort(spot.date);
  return spot.time ? `${day} · ${spot.time}` : day;
}

export function getRouteStops(citySlug: string): RouteStop[] {
  const spots = getMapSpotsForCity(citySlug);

  return spots.map((spot, index) => ({
    id: spot.id,
    order: spot.order,
    name: spot.name,
    lat: spot.lat,
    lng: spot.lng,
    when: getStopWhen(spot),
    // A pin with its own note is from a real trip: no stand-in photo or made-up note.
    note: spot.note ?? getStopNote(citySlug, spot.id, spot.name, index),
    imageUrl: spot.note ? undefined : getStopImageUrl(citySlug, spot.id, index),
  }));
}
