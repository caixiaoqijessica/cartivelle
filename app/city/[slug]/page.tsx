import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCities,
  getCityBySlug,
  getImagesByCityAndType,
  getTripDays,
} from "@/lib/data";
import { CityHero } from "@/components/city/CityHero";
import { CityMap } from "@/components/city/CityMap";
import { ItineraryTimeline } from "@/components/city/ItineraryTimeline";
import { CityGallery } from "@/components/city/CityGallery";
import { JournalSection } from "@/components/city/JournalSection";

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

  const tripDays = getTripDays(slug);
  const photos = getImagesByCityAndType(slug, "photo");
  const watercolors = getImagesByCityAndType(slug, "watercolor");

  return (
    <>
      <CityHero city={city} />
      <CityMap cityName={city.name} spots={city.mapSpots} />
      <ItineraryTimeline days={tripDays} />
      <CityGallery photos={photos} watercolors={watercolors} />
      <JournalSection journal={city.journal} cityName={city.name} />
    </>
  );
}
