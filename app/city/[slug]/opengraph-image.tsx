import { getCities, getCityBySlug } from "@/lib/data";
import { formatCoords } from "@/lib/story";
import { OG_SIZE, renderPostcard } from "@/lib/og";
import { SITE_URL } from "@/lib/site";

export const alt = "A postcard from this stop in the Cartivelle travel journal";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getCities().map((city) => ({ slug: city.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  const name = city?.name ?? "Cartivelle";

  return renderPostcard({
    kicker: "CARTIVELLE · TRAVEL JOURNAL",
    title: name,
    subtitle: city?.country ?? "A digital atlas of travels",
    footer: city ? formatCoords(city.lat, city.lng).toUpperCase() : new URL(SITE_URL).host.toUpperCase(),
    stampLetter: name.charAt(0),
    postmark: (city?.country ?? "Cartivelle").toUpperCase(),
  });
}
