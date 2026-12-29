import type { MetadataRoute } from "next";
import { getCities } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/gallery`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/shop`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/commissions`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.5 },
  ];

  const cityPages: MetadataRoute.Sitemap = getCities().map((city) => ({
    url: `${SITE_URL}/city/${city.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...cityPages];
}
