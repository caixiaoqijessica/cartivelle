"use client";

import Link from "next/link";
import type { ContactLink } from "@/components/about/PostcardChecklist";
import { COMMISSIONS_OPEN } from "@/data/commissions";
import { PassportPage, UvInk } from "./PassportParts";
import { OBSERVATIONS, OFFICER_BLUE, SERIAL_RED, UV } from "./passport-data";

/* ---------- a note from the bearer ---------- */

export function BearerNotePage({ className }: { className?: string }) {
  return (
    <PassportPage side="left" title="A note from the bearer" page={2} watermark="brush" className={className}>
      <h2 className="heading-display text-[1.7rem] leading-tight text-foreground sm:text-3xl">
        Hello, I&rsquo;m the artist behind Cartivelle
      </h2>
      <div className="mt-4 space-y-3.5 text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
        <p>
          I&rsquo;m a watercolor artist and travel photographer who believes the best souvenirs
          aren&rsquo;t things you buy — they&rsquo;re moments you capture and carry home on paper.
          Every trip becomes a series of small paintings: postcard-sized windows into the light,
          color, and feeling of a place.
        </p>
        <p>
          My work sits at the intersection of plein air painting and travel documentary
          photography. I walk slowly through cities, sketchbook in hand, pausing wherever the light
          does something unexpected. Back at my desk — or sometimes still in the hotel room — those
          sketches become finished watercolor postcards.
        </p>
        <p>
          This site is my digital atlas: an invitation to wander through the places I&rsquo;ve
          painted and photographed, and perhaps find a corner of the world that speaks to you too.
        </p>
      </div>
      <p className="font-script mt-auto pt-4 text-right text-4xl text-[#2f4a7a]">Jessica</p>

      <UvInk className="absolute top-0 right-0 max-w-[55%] rotate-[-4deg] text-right" color={UV.pink}>
        <span className="font-hand text-lg leading-tight">
          P.S. the best souvenirs aren&rsquo;t things you buy
        </span>
      </UvInk>
    </PassportPage>
  );
}

/* ---------- observations ---------- */

/** The Observations page, where an officer has written a few endorsements. */
export function ObservationsPage({ className }: { className?: string }) {
  return (
    <PassportPage side="right" title="Observations" page={3} watermark="pin" className={className}>
      <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
        Official endorsements · Mentions officielles
      </p>
      <ol className="mt-3">
        {OBSERVATIONS.map((text, i) => (
          <li key={text} className="flex gap-3 border-b border-dashed border-[#2f6f73]/25 py-2.5">
            <span className="pt-1 font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
            <p className="font-hand text-[1.15rem] leading-snug" style={{ color: OFFICER_BLUE }}>
              {text}
            </p>
          </li>
        ))}
      </ol>

      <div className="relative mt-auto flex items-end justify-between pt-6">
        <svg viewBox="0 0 140 40" className="w-28" fill="none" stroke={OFFICER_BLUE} strokeWidth="1.6" strokeLinecap="round" aria-hidden>
          <path d="M4 30 C 14 8, 22 34, 32 18 S 46 6, 50 24 C 54 36, 64 10, 74 20 S 92 32, 100 16 C 106 6, 112 30, 136 22" />
        </svg>
        <svg
          viewBox="0 0 150 64"
          className="w-36 rotate-[-8deg] mix-blend-multiply"
          fill="none"
          stroke={SERIAL_RED}
          aria-label="Endorsed by the Ministry of Wandering"
        >
          <g filter="url(#passport-ink)">
            <rect x="3" y="3" width="144" height="58" rx="5" strokeWidth="2.6" />
            <g fill={SERIAL_RED} stroke="none" textAnchor="middle" style={{ fontFamily: "var(--font-dm-mono), monospace" }}>
              <text x="75" y="30" fontSize="17" letterSpacing="4">ENDORSED</text>
              <text x="75" y="48" fontSize="7" letterSpacing="1.8">MINISTRY OF WANDERING</text>
            </g>
          </g>
        </svg>
      </div>

      <UvInk className="absolute inset-x-0 top-[38%] text-center" color={UV.green}>
        <span className="font-hand mx-auto block max-w-[80%] rotate-[-6deg] text-xl leading-tight">
          Real passports glow under UV light too. This one is just showing off.
        </span>
      </UvInk>
    </PassportPage>
  );
}

/* ---------- customs declaration (the shop) ---------- */

function FormRow({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-[#2f6f73]/25 py-2">
      <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
        {n}. {label}
      </p>
      <p className="font-hand mt-0.5 text-[1.12rem] leading-snug" style={{ color: OFFICER_BLUE }}>
        {children}
      </p>
    </div>
  );
}

function Box({ checked, children }: { checked: boolean; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" aria-hidden>
        <rect x="1.5" y="1.5" width="13" height="13" strokeWidth="1.2" className="text-muted" />
        {checked && (
          <path d="M3.5 8.5 L7 12 L14.5 2.5" strokeWidth="2" strokeLinecap="round" style={{ stroke: OFFICER_BLUE }} />
        )}
      </svg>
      <span className="sr-only">{checked ? "Yes:" : "No:"}</span>
      {children}
    </span>
  );
}

/** The shop, as a customs declaration. */
export function CustomsPage({ page, etsy, className }: { page: number; etsy?: ContactLink; className?: string }) {
  return (
    <PassportPage side="left" title="Customs declaration · Déclaration en douane" page={page} watermark="suitcase" className={className}>
      <p className="text-[14px] leading-relaxed text-muted">
        Cartivelle is my watercolor postcard brand: hand-painted originals and limited print runs
        inspired by cities around the world.
      </p>
      <div className="mt-3">
        <FormRow n={1} label="Goods carried">
          Watercolor postcards, small enough to send to someone you love.
        </FormRow>
        <FormRow n={2} label="Materials">
          300gsm cold-press paper, professional watercolor pigments.
        </FormRow>
        <FormRow n={3} label="Origin">
          The UK, Ireland and Europe, from Glasgow to Wrocław. More cities on the horizon.
        </FormRow>
        <FormRow n={4} label="Available from">
          {etsy ? (
            <>
              Prints on{" "}
              <a href={etsy.href} target="_blank" rel="noopener noreferrer" className="underline decoration-accent/50 underline-offset-4 hover:text-accent-deep">
                Etsy
              </a>
              .
            </>
          ) : (
            "March 2027: a set of five postcards in the shop."
          )}{" "}
          {COMMISSIONS_OPEN ? "Commissions by request." : "Commissions from March 2027."}
        </FormRow>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-foreground">
        <Box checked>Art</Box>
        <Box checked>Postcards</Box>
        <Box checked={false}>Commercial quantities of snacks</Box>
      </div>
      <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
        Anything else to declare?
      </p>
      <p className="font-hand text-[1.15rem]" style={{ color: OFFICER_BLUE }}>
        Only a very large amount of paint.
      </p>

      <Link
        href="/shop"
        className="group mt-auto inline-flex items-center gap-2 self-start pt-5 font-mono text-xs tracking-[0.16em] text-accent-deep uppercase"
      >
        <span className="rounded-sm border-2 border-current px-3 py-1.5 transition-transform group-hover:-rotate-2">
          Visit the shop &rarr;
        </span>
      </Link>

      <UvInk className="absolute right-0 bottom-2 rotate-[-5deg]" color={UV.cyan}>
        <span className="font-hand text-lg">Undeclared: one (1) spare sketchbook.</span>
      </UvInk>
    </PassportPage>
  );
}

/* ---------- emergency contact ---------- */

/** The emergency contact page, with a boarding pass that opens an email. */
export function ContactPage({
  page,
  email,
  links,
  className,
}: {
  page: number;
  email: ContactLink;
  links: ContactLink[];
  className?: string;
}) {
  return (
    <PassportPage side="right" title="Emergency contact · Personne à prévenir" page={page} watermark="plane" className={className}>
      <p className="font-hand text-[1.25rem] leading-snug" style={{ color: OFFICER_BLUE }}>
        In case of emergency, a postcard swap, or a city that needs painting, please contact:
      </p>

      <dl className="mt-3 space-y-2">
        <div>
          <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">Name / Nom</dt>
          <dd className="font-script text-3xl leading-tight text-[#2f4a7a]">Jessica</dd>
        </div>
        {[email, ...links].map((link) => (
          <div key={link.label} className="border-b border-[#2f6f73]/20 pb-1.5">
            <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">{link.label}</dt>
            <dd className="text-[14px] font-medium">
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="text-foreground underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-deep"
              >
                {link.handle}
              </a>
            </dd>
          </div>
        ))}
      </dl>

      <a
        href={email.href}
        className="group mt-5 flex overflow-hidden rounded-md shadow-[0_8px_18px_-12px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-1deg]"
        aria-label="Say hello by email"
      >
        <span className="flex-1 bg-[#fbf7ec] px-4 py-3">
          <span className="block font-mono text-[11px] tracking-[0.22em] text-accent-deep">
            BOARDING PASS · CARTE D&rsquo;EMBARQUEMENT
          </span>
          <span className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
            <span>From <b className="block text-[12px] font-medium text-foreground">Your inbox</b></span>
            <span>To <b className="block text-[12px] font-medium text-foreground">Jessica</b></span>
            <span>Flight <b className="block text-[12px] font-medium text-foreground">CRT 001</b></span>
            <span>Seat <b className="block text-[12px] font-medium text-foreground">1A · Window</b></span>
          </span>
        </span>
        <span className="relative flex w-24 flex-col items-center justify-center gap-2 border-l-2 border-dashed border-[#fbf7ec] bg-accent-deep px-2 text-center text-note transition-colors group-hover:bg-foreground">
          <svg viewBox="0 0 60 18" className="w-14" aria-hidden>
            {Array.from({ length: 22 }, (_, i) => (
              <rect key={i} x={i * 2.7} y="0" width={i % 3 ? 1.1 : 1.9} height="18" fill="currentColor" />
            ))}
          </svg>
          <span className="font-hand text-lg leading-none">say hello &rarr;</span>
        </span>
      </a>

      <a href="#connect" className="font-hand mt-auto pt-4 text-center text-lg text-muted transition-colors hover:text-accent-deep">
        or fill in the postcard tucked in the back &darr;
      </a>

      <UvInk className="absolute top-1 right-0 rotate-[5deg]" color={UV.green}>
        <span className="font-hand text-lg">Yes, you can actually write to me.</span>
      </UvInk>
    </PassportPage>
  );
}
