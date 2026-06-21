import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the artist behind Wander & Wash — watercolor postcards and travel photography from around the world.",
};

export default function AboutPage() {
  return <AboutContent />;
}
