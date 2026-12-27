import type { MotionValue } from "framer-motion";

/**
 * How the globe is being looked at, shared from the 3D scene with the page
 * every frame (motion values, so nothing re-renders).
 */
export interface GlobeView {
  /**
   * How far the globe has turned, in radians, accumulated without wrapping.
   * Grows as the surface facing you moves right (the idle spin, a drag, or
   * the turn towards a clicked pin).
   */
  turn: MotionValue<number>;
  /** Camera height: negative when looking down on the globe from above (radians). */
  tilt: MotionValue<number>;
  /** On-screen globe size relative to the default view (zooming in grows it). */
  zoom: MotionValue<number>;
}

/** The globe opens looking down on Europe, where most of the pins are. */
const OPENING_LAT = 38;
export const OPENING_LNG = 10;

/** Default camera distance; the globe fills ~90% of the canvas height there. */
export const GLOBE_CAMERA_DISTANCE = 2.85;
export const GLOBE_FOV = 45;

/**
 * The globe's on-screen radius as a share of the canvas height, unzoomed:
 * tan(asin(1 / 2.85)) / tan(22.5deg) / 2. Multiply by the view's zoom.
 */
export const GLOBE_RADIUS_SHARE = 0.452;

const tilt = (OPENING_LAT * Math.PI) / 180;
export const OPENING_CAMERA: [number, number, number] = [
  0,
  GLOBE_CAMERA_DISTANCE * Math.sin(tilt),
  GLOBE_CAMERA_DISTANCE * Math.cos(tilt),
];
