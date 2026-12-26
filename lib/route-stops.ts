import { getMapSpotsForCity } from "@/data/city-map-spots";
import {
  wroclawRouteImageBySpot,
  wroclawRouteNotes,
} from "@/data/wroclaw-route";
import { getWroclawPublicId } from "@/data/wroclaw-images";
import { cloudinaryUrl } from "@/lib/cloudinary";
import type { MapSpot, RouteStop } from "@/lib/types";
import { formatDayShort } from "@/lib/utils";

function getStopImageUrl(citySlug: string, spotId: string): string | undefined {
  if (citySlug !== "wroclaw") return undefined;
  const imageId = wroclawRouteImageBySpot[spotId];
  const publicId = imageId ? getWroclawPublicId(imageId) : undefined;
  return publicId ? cloudinaryUrl(publicId, { width: 320 }) : undefined;
}

/** "Sun 24 May · 13:00" for pins from a real trip. */
function getStopWhen(spot: MapSpot): string | undefined {
  if (!spot.date) return undefined;
  const day = formatDayShort(spot.date);
  return spot.time ? `${day} · ${spot.time}` : day;
}

export function getRouteStops(citySlug: string): RouteStop[] {
  const spots = getMapSpotsForCity(citySlug);

  return spots.map((spot) => ({
    id: spot.id,
    order: spot.order,
    name: spot.name,
    lat: spot.lat,
    lng: spot.lng,
    when: getStopWhen(spot),
    // Only real notes and photos of that very spot: most landmarks have neither.
    note: spot.note ?? (citySlug === "wroclaw" ? wroclawRouteNotes[spot.id] : undefined),
    imageUrl: getStopImageUrl(citySlug, spot.id),
  }));
}
