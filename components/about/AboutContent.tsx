"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { COMMISSIONS_OPEN } from "@/data/commissions";
import { fadeInUp } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PostcardChecklist, type ContactLink } from "@/components/about/PostcardChecklist";
import { PassportBook } from "@/components/about/passport/PassportBook";
import type { PassportEntry } from "@/components/about/passport/passport-data";
import { useContactEmail } from "@/lib/contact";

// TODO: add Etsy if a shop opens there.
const otherLinks: ContactLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/jjessycac/", handle: "@jjessycac" },
];

// TODO: Jessica's own photo, e.g. "/portrait.webp" in public/. A sketch shows until then.
const PORTRAIT: string | undefined = undefined;

export function AboutContent({ entries }: { entries: PassportEntry[] }) {
  // The address only appears once the page runs in a browser (see lib/contact.ts).
  const email = useContactEmail();
  const emailLink: ContactLink = {
    label: "Email",
    href: email ? `mailto:${email}` : "#connect",
    handle: email || "email me",
  };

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

          <motion.div {...fadeInUp} className="mt-16 flex flex-col items-center gap-4 text-center">
            <p className="font-hand text-2xl text-accent-deep">a place you&rsquo;d like painted?</p>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Homes, cafés, wedding venues or a city that means something to you.{" "}
              {COMMISSIONS_OPEN
                ? "Tell me the place, the size and when you need it."
                : "Commissions open in March 2027."}
            </p>
            <Link
              href="/commissions"
              className="inline-flex min-h-11 items-center rounded-full border border-accent px-6 py-3 text-sm tracking-wide text-foreground transition-colors hover:bg-accent/10"
            >
              {COMMISSIONS_OPEN ? "See sizes and prices" : "Tell me what you'd like"}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
