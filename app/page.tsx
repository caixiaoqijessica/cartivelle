import { getAllCityPreviews } from "@/lib/data";
import { HomeGlobe } from "@/components/globe/HomeGlobe";

export default function HomePage() {
  const previews = getAllCityPreviews();

  return <HomeGlobe previews={previews} />;
}
