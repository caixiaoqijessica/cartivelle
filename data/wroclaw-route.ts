import type { WroclawPhotoId } from "@/data/wroclaw-images";

/** Route stop id → Wrocław photo id (semantic filename) */
export const wroclawRouteImageBySpot: Record<string, WroclawPhotoId> = {
  "old-town": "wroclaw-old-town",
  "bourgeois-art-museum": "wroclaw-museum-sztuki",
  cathedral: "wroclaw-cathedral",
  "national-museum": "wroclaw-national-museum",
};

/** Short sidebar / hover notes per route stop */
export const wroclawRouteNotes: Record<string, string> = {
  "old-town": "Market Square, dwarfs, and street life in the historic centre",
  "bourgeois-art-museum": "Museum Sztuki Mieszczańskiej — bourgeois art in the old town",
  cathedral: "Wrocław Cathedral on Cathedral Island (Ostrów Tumski)",
  "national-museum": "National Museum — Polish art and Silesian collections",
};
