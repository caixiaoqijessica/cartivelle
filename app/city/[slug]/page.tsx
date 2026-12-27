import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCities,
  getCityBySlug,
  getImagesByCityAndType,
  getItinerary,
} from "@/lib/data";
import { UK_TRIP, ukOpen2026, ukTripItinerary } from "@/data/uk-trip-2026";
import { formatDate } from "@/lib/utils";
import { afterFirstSentence, firstSentence, formatCoords } from "@/lib/story";
import { CityStory, ToneSection } from "@/components/city/CityStory";
import { CityHero } from "@/components/city/CityHero";
import { CityMarquee } from "@/components/city/CityMarquee";
import { CityStatement } from "@/components/city/CityStatement";
import { CityRouteSection } from "@/components/city/CityRouteSection";
import { CityGallery } from "@/components/city/CityGallery";
import { JournalSection } from "@/components/city/JournalSection";
import { NextStop } from "@/components/city/NextStop";
import { ItineraryTimeline, type TripDayLink } from "@/components/city/ItineraryTimeline";
import { UkOpenFeature } from "@/components/city/UkOpenFeature";
import { CityShopShelf } from "@/components/city/CityShopShelf";
import { EmailSignup } from "@/components/signup/EmailSignup";
import { getArtProductsForCity } from "@/data/products";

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

  // The share image is the postcard drawn by ./opengraph-image.tsx.
  return {
    title: `${city.name} — Travel Journal`,
    description: city.journal
      ? `${city.name}, ${city.country} in Jessica's digital atlas: a route map and travel journal.`
      : `${city.name}, ${city.country} in Jessica's digital atlas. Journal coming soon.`,
    alternates: { canonical: `/city/${city.slug}` },
    openGraph: {
      title: `${city.name} — Travel Journal`,
      description: city.journal ? firstSentence(city.journal) : "Journal coming soon.",
      type: "article",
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

  // The first sentence is the big statement, so the journal picks up after it.
  const journal = city.journal && afterFirstSentence(city.journal);

  // Next stop follows the atlas order and wraps around.
  const cities = getCities();
  const next = cities[(cities.findIndex((c) => c.slug === slug) + 1) % cities.length];

  // The real day-by-day plan, where the city was on a trip with one.
  const itinerary = getItinerary(slug);
  const tripDays: TripDayLink[] = [];
  for (const day of ukTripItinerary) {
    if (tripDays.some((d) => d.tripDay === day.tripDay)) continue;
    const dayCity = cities.find((c) => c.slug === day.citySlug);
    tripDays.push({ tripDay: day.tripDay, date: day.date, citySlug: day.citySlug, cityName: dayCity?.name ?? day.citySlug });
  }

  return (
    <CityStory>
      <ToneSection tone="paper">
        <CityHero city={city} />
        {/* With nothing of its own yet, the marquee would only repeat the hero photo. */}
        {(city.journal || postcardImage) && (
          <CityMarquee
            name={city.name}
            country={city.country}
            visited={city.visitedDate ? formatDate(city.visitedDate) : "journal coming soon"}
            coords={formatCoords(city.lat, city.lng)}
            postcard={postcard}
          />
        )}
        {city.journal && <CityStatement text={firstSentence(city.journal)} />}
      </ToneSection>

      {city.routeStops.length > 0 && (
        <ToneSection tone="kraft">
          <CityRouteSection
            cityName={city.name}
            centerLat={city.lat}
            centerLng={city.lng}
            stops={city.routeStops}
            isRoute={itinerary.length > 0}
          />
          {itinerary.length > 0 && (
            <ItineraryTimeline
              cityName={city.name}
              citySlug={city.slug}
              days={itinerary}
              trip={{ name: UK_TRIP.name, dateRange: UK_TRIP.dateRange, days: tripDays }}
            />
          )}
        </ToneSection>
      )}

      {ukOpen2026.citySlug === slug && (
        <ToneSection tone="ink">
          <UkOpenFeature />
        </ToneSection>
      )}

      {photos.length + watercolors.length > 0 && (
        <ToneSection tone="ink">
          <CityGallery
            cityName={city.name}
            photos={photos}
            watercolors={watercolors}
          />
        </ToneSection>
      )}

      <ToneSection tone="paper">
        {journal && (
          <JournalSection journal={journal} cityName={city.name} visitedDate={city.visitedDate} />
        )}
        <CityShopShelf cityName={city.name} products={getArtProductsForCity(slug)} />
        <EmailSignup />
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
