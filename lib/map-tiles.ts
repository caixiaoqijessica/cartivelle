/**
 * Base map for the Leaflet maps. Keyless OpenStreetMap tiles: CARTO's raster
 * basemaps (used before) now return an "API KEY REQUIRED" image without a key.
 * OSM's tile policy asks for visible attribution and modest traffic, so keep the
 * attribution and don't prefetch tiles. The paper tint is applied in CSS
 * (`.leaflet-tile-pane` in app/globals.css).
 */
export const MAP_TILES = {
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
} as const;
