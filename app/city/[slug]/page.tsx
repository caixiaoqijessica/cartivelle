import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCities,
  getCityBySlug,
  getImagesByCityAndType,
} from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { firstSentence, formatCoords } from "@/lib/story";
import { CityStory, ToneSection } from "@/components/city/CityStory";
import { CityHero } from "@/components/city/CityHero";
import { CityMarquee } from "@/components/city/CityMarquee";
import { CityStatement } from "@/components/city/CityStatement";
import { CityRouteSection } from "@/components/city/CityRouteSection";
import { CityGallery } from "@/components/city/CityGallery";
import { JournalSection } from "@/components/city/JournalSection";
import { NextStop } from "@/components/city/NextStop";

interface CityPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getCities().map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (!city) {
    return { title: "City Not Found" };
  }

  return {
    title: `${city.name} — Travel Journal`,
    description: `Explore travel photography and watercolor postcards from ${city.name}, ${city.country}.`,
    openGraph: {
      title: `${city.name} — Travel Journal`,
      description: city.journal.slice(0, 160),
      images: [{ url: city.heroImage }],
    },
  };
}

export default async function CityPage({ params }: CityPageProps) {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (!city) {
    notFound();
  }

  const photos = getImagesByCityAndType(slug, "photo");
  const watercolors = getImagesByCityAndType(slug, "watercolor");

  // The marquee postcard: a watercolour if there is one, else a photo, else the hero.
  const postcardImage = watercolors[0] ?? photos[0];
  const postcard = postcardImage
    ? { url: postcardImage.url, alt: postcardImage.alt }
    : { url: city.heroImage, alt: `${city.name}, ${city.country}` };

  // Next stop follows the atlas order and wraps around.
  const cities = getCities();
  const next = cities[(cities.findIndex((c) => c.slug === slug) + 1) % cities.length];

  return (
    <CityStory>
      <ToneSection tone="paper">
        <CityHero city={city} />
        <CityMarquee
          name={city.name}
          country={city.country}
          visited={formatDate(city.visitedDate)}
          coords={formatCoords(city.lat, city.lng)}
          postcard={postcard}
        />
        <CityStatement text={firstSentence(city.journal)} />
      </ToneSection>

      {city.routeStops.length > 0 && (
        <ToneSection tone="kraft">
          <CityRouteSection
            cityName={city.name}
            centerLat={city.lat}
            centerLng={city.lng}
            stops={city.routeStops}
          />
        </ToneSection>
      )}

      <ToneSection tone="ink">
        <CityGallery
          cityName={city.name}
          photos={photos}
          watercolors={watercolors}
        />
      </ToneSection>

      <ToneSection tone="paper">
        <JournalSection
          journal={city.journal}
          cityName={city.name}
          visitedDate={city.visitedDate}
        />
        <NextStop
          slug={next.slug}
          name={next.name}
          country={next.country}
          image={next.heroImage}
        />
      </ToneSection>
    </CityStory>
  );
}
