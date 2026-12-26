/**
 * Everything the playful passport on the About page says. None of it is a real
 * document: the issuer, ministry and numbers are made up, and the fields are
 * jokes standing in for the real ones (Medium instead of Sex, Paper instead of
 * Height, and so on).
 */

export const PASSPORT_NO = "CRT000001";
export const ISSUER = "The Republic of Elsewhere";
export const ISSUER_FR = "République d’Ailleurs";
export const MINISTRY = "Ministry of Wandering & Watercolors";

/* Colours of the booklet and its inks. */
export const COVER = "#1e3442";
export const PAGE = "#f8f2e4";
export const TEAL = "#2f6f73";
export const SERIAL_RED = "#b0322a";
export const OFFICER_BLUE = "#2f4a7a";

/** Fluorescent inks that only show under the UV light. */
export const UV = { green: "#b8ff5c", pink: "#ff7ad9", cyan: "#6ef3ff" } as const;

/** One city, as a passport stamp. */
export interface PassportEntry {
  slug: string;
  city: string;
  country: string;
  /** ISO date, e.g. 2024-06-12. Missing until it is confirmed. */
  visited?: string;
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "12 JUN 2024", read straight from the ISO date so time zones can't shift it. */
export function stampDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d} ${MONTHS[Number(m) - 1]} ${y}`;
}

/** "12 June 2024", for screen readers. */
export function spokenDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${Number(d)} ${MONTHS_LONG[Number(m) - 1]} ${y}`;
}

/** The two machine-readable lines at the foot of the photo page (44 characters each). */
export function machineLines(firstVisit: string) {
  const [y, m, d] = firstVisit.split("-");
  const line1 = "P<ELSWANDERER<<JESSICA".padEnd(44, "<");
  const line2 = `${PASSPORT_NO}<7ELS${y.slice(2)}${m}${d}<<WHEREVERTHELIGHTISGOOD`.padEnd(44, "<").slice(0, 44);
  return [line1, line2] as const;
}

/** Endorsements an officer has written on the Observations page. */
export const OBSERVATIONS = [
  "The holder may stop without warning wherever the light does something unexpected.",
  "Walks slowly through cities, sketchbook in hand. Please allow extra time at every corner.",
  "Known to finish paintings in the hotel room before unpacking.",
  "Excess baggage: postcards. Duty waived.",
  "A window seat has been requested on every journey. Request granted.",
  "Not to be separated from the sketchbook under any circumstances.",
];

/** Small print on the visa stamps. */
export const STAMP_CAPTIONS = [
  "ADMITTED",
  "PAINTS DECLARED",
  "SKETCHBOOK OK",
  "GOOD LIGHT",
  "WINDOW SEAT",
  "NO ITINERARY",
  "ENTRY",
  "BRUSHES CLEARED",
  "WANDER PERMIT",
  "TEA BREAK OK",
  "ARRIVED",
  "STAY AS LONG",
];

/** Stamp-pad inks. */
export const STAMP_INKS = ["#2f4a7a", "#a8402f", "#3d6b4f", "#6b4a8a", "#b4552f", "#2f6f73"];

/** Under UV, each visa page's stretch of the route turns out to be a constellation. */
export const CONSTELLATIONS = [
  "The Paintbrush",
  "The Lesser Suitcase",
  "Ursa Minor Detour",
  "The Window Seat",
  "The Lost Umbrella",
  "The Long Layover",
];

/** Hidden UV messages, one per visa page. */
export const VISA_UV_NOTES = [
  "No stamps were harmed in the making of this page.",
  "This page smells faintly of airport coffee.",
  "Collect them all.",
  "Next stamp: TBC.",
];
