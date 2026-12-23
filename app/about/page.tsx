import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";
import { getCities } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the artist behind Cartivelle — watercolor postcards and travel photography from around the world.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  // Every city becomes a stamp in the passport.
  const entries = getCities().map((city) => ({
    slug: city.slug,
    city: city.name,
    country: city.country,
    visited: city.visitedDate,
  }));
  return <AboutContent entries={entries} />;
}
