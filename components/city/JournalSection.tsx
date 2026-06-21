"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface JournalSectionProps {
  journal: string;
  cityName: string;
}

export function JournalSection({ journal, cityName }: JournalSectionProps) {
  const paragraphs = journal.trim().split("\n\n");

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <SectionHeading title="Journal" subtitle={`Notes from ${cityName}`} />

        <motion.div {...fadeInUp} className="mx-auto max-w-3xl">
          <blockquote className="heading-display mb-10 border-l-2 border-accent pl-6 text-2xl leading-snug text-foreground md:text-3xl">
            Every city leaves a color on the palette.
          </blockquote>

          <div className="prose-journal">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
