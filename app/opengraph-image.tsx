import { OG_SIZE, renderPostcard } from "@/lib/og";
import { SITE_URL } from "@/lib/site";

export const alt = "Cartivelle: a digital atlas of travels in watercolour";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderPostcard({
    kicker: "TRAVEL ART · JOURNALS · POSTCARDS",
    title: "Cartivelle",
    subtitle: "A digital atlas of travels in watercolour",
    footer: new URL(SITE_URL).host.toUpperCase(),
    stampLetter: "C",
    postmark: "DIGITAL ATLAS",
  });
}
