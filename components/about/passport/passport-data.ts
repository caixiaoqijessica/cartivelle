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
  const line2 = `${PASSPORT_NO}<7ELS${y.slice(2)}${m}${d}<<SIDETRACKED<BY<A<CAT`.padEnd(44, "<").slice(0, 44);
  return [line1, line2] as const;
}

/** Endorsements on the Observations page. All true: these come from Jessica's own answers. */
export const OBSERVATIONS = [
  "Gets sidetracked. Allow extra time for cats, random alleys and grannies who run shops.",
  "Finishes paintings on the spot, at the live location.",
  "Always has a sketchbook. Do not separate.",
  "Always wants the window seat.",
  "Always needs white paint.",
];

/** Small print on the visa stamps. */
export const STAMP_CAPTIONS = [
  "ADMITTED",
  "SKETCHBOOK OK",
  "SIDETRACKED",
  "PAINTS DECLARED",
  "CATS PERMITTED",
  "ENTRY",
  "WHITE PAINT LOW",
  "ALLEY ACCESS",
  "ARRIVED",
  "BRUSHES CLEARED",
];

/** Stamp-pad inks. */
export const STAMP_INKS = ["#2f4a7a", "#a8402f", "#3d6b4f", "#6b4a8a", "#b4552f", "#2f6f73"];

/** Under UV, each visa page's stretch of the route turns out to be a constellation. */
export const CONSTELLATIONS = [
  "The Paintbrush",
  "The Cat",
  "The Sketchbook",
  "The Random Alley",
  "The Empty Tube",
  "The Granny",
];

/** Notes in white paint at the foot of the visa pages. Page 6 has a sun instead. */
export const VISA_PAINT_NOTES: (string | null)[] = [
  "still sidetracked",
  "painted on the spot",
  null,
  "sketchbook: yes",
  "running low on white",
  null,
];
