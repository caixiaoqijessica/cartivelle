"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PostcardChecklist, type ContactLink } from "@/components/about/PostcardChecklist";
import { PassportBook } from "@/components/about/passport/PassportBook";
import type { PassportEntry } from "@/components/about/passport/passport-data";

// TODO: placeholder links; swap in the real Instagram, Etsy and email.
const emailLink: ContactLink = {
  label: "Email",
  href: "mailto:hello@wanderandwash.com",
  handle: "hello@wanderandwash.com",
};

const socialLinks: ContactLink[] = [
  { label: "Instagram", href: "https://instagram.com", handle: "@jjessycac" },
  { label: "Etsy", href: "https://etsy.com", handle: "Wander & Wash Shop" },
  emailLink,
];

// TODO: placeholder portrait; swap in Jessica's own photo.
const PORTRAIT = "https://picsum.photos/seed/artist-portrait/480/640";

export function AboutContent({ entries }: { entries: PassportEntry[] }) {
  const otherLinks = socialLinks.filter((link) => link !== emailLink);

  return (
    <div className="pt-16">
      <section className="overflow-x-clip pt-24 pb-10 md:pt-32 md:pb-12">
        <div className="container-narrow">
          <PassportBook entries={entries} portrait={PORTRAIT} email={emailLink} links={otherLinks} />
        </div>
      </section>

      <section id="connect" className="scroll-mt-20 pt-10 pb-24 md:pb-32">
        <div className="container-narrow">
          <motion.div {...fadeInUp}>
            <SectionHeading title="Tucked in the back" subtitle="Get in touch" align="center" />
          </motion.div>

          <motion.div {...fadeInUp}>
            <PostcardChecklist chatHref={emailLink.href} links={otherLinks} />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
