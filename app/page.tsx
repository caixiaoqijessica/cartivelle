import type { Metadata } from "next";
import { getAllCityPreviews } from "@/lib/data";
import { HomeGlobe } from "@/components/globe/HomeGlobe";
import { PlaceIndex } from "@/components/home/PlaceIndex";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const previews = getAllCityPreviews();

  return (
    <>
      <HomeGlobe previews={previews} />
      <PlaceIndex previews={previews} />
    </>
  );
}
