/** The public address of the site, used for sitemaps, canonical links and share images. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://cartivelle.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Cartivelle";

export const SITE_DESCRIPTION =
  "A digital atlas of travels in watercolour postcards and travel photography.";
