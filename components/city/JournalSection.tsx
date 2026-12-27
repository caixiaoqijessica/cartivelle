"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PenWipe } from "@/components/motion/PenWipe";
import { Postmark } from "@/components/ui/Postmark";

interface JournalSectionProps {
  journal?: string;
  cityName: string;
  visitedDate?: string;
}

export function JournalSection({
  journal,
  cityName,
  visitedDate,
}: JournalSectionProps) {
  if (!journal) {
    return (
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading title="Journal" subtitle={`Notes from ${cityName}`} />
          <Reveal variant="rise" className="mx-auto max-w-3xl">
            <div className="paper-shadow -rotate-[0.6deg]">
              <div className="ruled-page torn-edge paper-grain py-12 pr-6 pl-16 md:py-16 md:pr-14 md:pl-20">
                <p className="heading-display text-2xl leading-snug text-foreground md:text-3xl">
                  Journal coming soon
                </p>
                <p className="font-hand mt-4 text-xl text-accent-deep">
                  this page is still blank
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  const paragraphs = journal.trim().split("\n\n");
  const date = visitedDate ? new Date(visitedDate) : null;
  // Dates are plain YYYY-MM-DD (parsed as UTC); read them back in UTC.
  const month = date
    ?.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" })
    .toUpperCase();
  const year = date ? String(date.getUTCFullYear()) : undefined;

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <SectionHeading title="Journal" subtitle={`Notes from ${cityName}`} />

        <Reveal variant="rise" className="relative mx-auto max-w-3xl">
          {/* VISITED postmark slammed onto the corner of the page */}
          {month && year && (
            <div className="absolute -top-14 -right-2 z-10 w-40 text-accent-deep/80 mix-blend-multiply md:-top-16 md:-right-24 md:w-52">
              <Reveal variant="stamp" delay={0.5} margin="-120px">
                <Postmark
                  top="VISITED"
                  bottom={cityName.toUpperCase()}
                  line1={month}
                  line2={year}
                />
              </Reveal>
            </div>
          )}

          <div className="paper-shadow -rotate-[0.6deg]">
            <div className="ruled-page torn-edge paper-grain py-12 pr-6 pl-16 md:py-16 md:pr-14 md:pl-20">
              <div className="prose-journal text-foreground/80">
                {paragraphs.map((paragraph, index) => (
                  <Reveal key={index} variant="rise" delay={index * 0.12}>
                    <p
                      className={
                        index === 0
                          ? "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-accent-deep"
                          : "mt-6"
                      }
                    >
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>

              <div className="mt-10 flex justify-end">
                <PenWipe trigger="inView" duration={1.5} delay={0.2}>
                  <span className="font-script text-5xl text-foreground md:text-6xl">
                    &mdash; Jessica
                  </span>
                </PenWipe>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
