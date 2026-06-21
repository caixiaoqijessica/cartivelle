"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", handle: "@wanderandwash" },
  { label: "Etsy", href: "https://etsy.com", handle: "Wander & Wash Shop" },
  { label: "Email", href: "mailto:hello@wanderandwash.com", handle: "hello@wanderandwash.com" },
];

export function AboutContent() {
  return (
    <div className="pt-16">
      <section className="section-padding">
        <div className="container-narrow">
          <motion.div {...fadeInUp}>
            <SectionHeading title="About" subtitle="The artist" align="center" />
          </motion.div>

          <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-[240px_1fr] md:items-start">
            <motion.div
              {...fadeInUp}
              className="relative mx-auto aspect-[3/4] w-48 overflow-hidden rounded-2xl md:mx-0 md:w-full"
            >
              <Image
                src="https://picsum.photos/seed/artist-portrait/480/640"
                alt="Artist portrait"
                fill
                className="object-cover"
                sizes="240px"
              />
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-6"
            >
              <motion.div variants={staggerItem}>
                <h3 className="heading-display text-2xl text-foreground md:text-3xl">
                  Hello, I&apos;m the artist behind Wander & Wash
                </h3>
              </motion.div>

              <motion.p variants={staggerItem} className="prose-journal text-base">
                I&apos;m a watercolor artist and travel photographer who believes
                the best souvenirs aren&apos;t things you buy — they&apos;re moments
                you capture and carry home on paper. Every trip becomes a series of
                small paintings: postcard-sized windows into the light, color, and
                feeling of a place.
              </motion.p>

              <motion.p variants={staggerItem} className="prose-journal text-base">
                My work sits at the intersection of plein air painting and travel
                documentary photography. I walk slowly through cities, sketchbook in
                hand, pausing wherever the light does something unexpected. Back at
                my desk — or sometimes still in the hotel room — those sketches
                become finished watercolor postcards.
              </motion.p>

              <motion.p variants={staggerItem} className="prose-journal text-base">
                This site is my digital atlas: an invitation to wander through the
                places I&apos;ve painted and photographed, and perhaps find a corner
                of the world that speaks to you too.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-narrow">
          <motion.div {...fadeInUp}>
            <SectionHeading
              title="The Postcard Shop"
              subtitle="Brand & business"
            />
          </motion.div>

          <motion.div {...fadeInUp} className="mx-auto max-w-3xl space-y-6">
            <p className="prose-journal text-base">
              Wander & Wash is my watercolor postcard brand — hand-painted originals
              and limited print runs inspired by cities around the world. Each
              postcard is painted on 300gsm cold-press paper using professional
              watercolor pigments, capturing the essence of a place in a format
              small enough to send to someone you love.
            </p>
            <p className="prose-journal text-base">
              The collection spans the UK, Ireland, and Europe — from Glasgow to Wrocław — with more cities on the horizon. Prints are available through my Etsy shop, and
              original paintings are released in small batches throughout the year.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow">
          <motion.div {...fadeInUp}>
            <SectionHeading title="Connect" subtitle="Get in touch" align="center" />
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="mx-auto flex max-w-md flex-col gap-4"
          >
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between rounded-xl border border-border px-6 py-4 transition-all duration-300 hover:border-accent/40 hover:shadow-sm"
              >
                <span className="text-sm tracking-wide text-muted">
                  {link.label}
                </span>
                <span className="text-sm text-foreground transition-colors group-hover:text-accent">
                  {link.handle}
                </span>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
