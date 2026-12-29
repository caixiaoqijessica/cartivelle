"use client";

import { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Crest, PassportPage, Seal, UvInk } from "./PassportParts";
import { Ball, Cat } from "./EasterEggs";
import {
  COVER,
  ISSUER,
  ISSUER_FR,
  MINISTRY,
  PASSPORT_NO,
  SERIAL_RED,
  UV,
  machineLines,
  stampDate,
} from "./passport-data";
import { PortraitSketch } from "@/components/about/passport/PortraitSketch";

const LEATHER = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='l'><feTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.22 0'/></filter><rect width='100%25' height='100%25' filter='url(%23l)'/></svg>")`;

/* ---------- the cover ---------- */

/** The front cover: navy leather, gold foil crest and lettering. */
export function PassportCover({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[6px_16px_16px_6px] px-6 py-10 text-center shadow-[0_30px_60px_-28px_rgba(0,0,0,0.8)] sm:py-12",
        className
      )}
      style={{ backgroundColor: COVER }}
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light" style={{ backgroundImage: LEATHER }} />
      {/* the spine fold and a soft sheen */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/35 to-transparent" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 30% 15%, rgba(255,255,255,0.10), transparent 60%)" }}
      />
      {/* blind-embossed frame */}
      <span aria-hidden className="pointer-events-none absolute inset-4 rounded-[8px] border border-[#d9b45a]/25" />
      <span aria-hidden className="pointer-events-none absolute inset-[22px] rounded-[5px] border border-black/25" />

      <div className="relative">
        <p className="gold-foil font-mono text-[11px] tracking-[0.32em] uppercase">{ISSUER}</p>
        <p className="gold-foil mt-1 font-mono text-[11px] tracking-[0.28em] uppercase">{ISSUER_FR}</p>
      </div>

      <Crest gold className="relative w-[42%] max-w-[150px] drop-shadow-[0_1px_0_rgba(0,0,0,0.45)]" />

      <div className="relative">
        <p className="gold-foil heading-display text-[2.6rem] leading-none font-normal tracking-[0.22em] sm:text-5xl">PASSPORT</p>
        <p className="gold-foil mt-2 font-mono text-[11px] tracking-[0.4em]">PASSEPORT</p>
      </div>

      <div className="relative flex flex-col items-center gap-3">
        <p className="gold-foil font-script text-3xl leading-tight sm:text-4xl">Jessica&rsquo;s digital atlas</p>
        {/* where the e-passport chip symbol would be: a palette instead */}
        <svg viewBox="0 0 48 30" className="w-11" fill="none" stroke="url(#passport-gold)" strokeWidth="1.6" aria-hidden>
          <rect x="1.5" y="1.5" width="45" height="27" rx="3" />
          <path d="M24 7.5c-6.5 0-11 3.3-11 7.4 0 3.3 3 4.2 5 3.4 1.6-.6 2.5.4 2.2 1.8-.4 1.8 1.2 2.9 3.8 2.9 6.2 0 11-3.4 11-8 0-4.2-4.5-7.5-11-7.5Z" />
          <circle cx="19" cy="12.5" r="1.2" />
          <circle cx="25" cy="11" r="1.2" />
          <circle cx="30" cy="14" r="1.2" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- inside the front cover ---------- */

/** The inside of the front cover: the Ministry's request to let the bearer pass. */
export function InsideCoverPage({ className, onClose }: { className?: string; onClose?: () => void }) {
  return (
    <PassportPage side="left" title={ISSUER} watermark="compass" className={className}>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="font-hand absolute -top-1 right-0 z-20 rounded px-1 text-base text-muted transition-colors hover:text-accent-deep"
        >
          close passport &times;
        </button>
      )}
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <Crest className="w-20 text-accent-deep" />
        <p className="heading-display mt-5 text-[1.2rem] leading-snug text-foreground italic sm:text-[1.3rem]">
          The {MINISTRY} requests and requires, in the name of curiosity, all those whom it may
          concern to allow the bearer to pass freely without let or hindrance, to follow any cat into
          any alley, and to afford her every assistance.
        </p>
        <span aria-hidden className="my-5 h-px w-20 bg-accent/40" />
        <p className="heading-display text-[0.98rem] leading-snug text-muted italic">
          Le Ministère de l&rsquo;Errance et de l&rsquo;Aquarelle prie et requiert toutes les
          autorités de laisser passer librement la titulaire, de la laisser suivre n&rsquo;importe
          quel chat dans n&rsquo;importe quelle ruelle, et de lui prêter toute assistance.
        </p>
      </div>
      <p className="mt-6 text-center font-mono text-[11px] leading-relaxed tracking-[0.14em] text-muted uppercase">
        This passport remains the property of the Ministry.
        <br />
        Please do not fold the postcards.
      </p>

      <UvInk className="absolute inset-x-0 top-6 flex flex-col items-center" color={UV.cyan}>
        <svg viewBox="0 0 300 60" className="w-[85%]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M8 48 C 70 4, 150 60, 230 18" strokeDasharray="2 7" />
          <path d="M228 10 L262 20 L232 30 L238 20 Z" fill="currentColor" />
        </svg>
        <span className="font-hand -mt-1 text-lg">psst&hellip; there&rsquo;s hidden ink on every page</span>
      </UvInk>
    </PassportPage>
  );
}

/* ---------- the photo page ---------- */

function Field({
  label,
  value,
  wide,
  serial,
}: {
  label: string;
  value: React.ReactNode;
  /** Full row always, or only on phones (where the half-width column is too narrow). */
  wide?: boolean | "phone";
  serial?: boolean;
}) {
  return (
    <div className={wide === "phone" ? "col-span-2 sm:col-span-1" : wide ? "col-span-2" : undefined}>
      <dt className="font-mono text-[11px] leading-tight tracking-[0.08em] text-muted uppercase">{label}</dt>
      <dd
        className={cn(
          "mt-0.5 text-[12.5px] leading-snug font-semibold tracking-[0.05em] text-foreground uppercase sm:text-[13px]",
          serial && "font-mono font-medium"
        )}
        style={serial ? { color: SERIAL_RED } : undefined}
      >
        {value}
      </dd>
    </div>
  );
}

/**
 * The photo page: portrait with a hologram that catches the light as the
 * pointer moves, the bearer's details (with the boring fields swapped for
 * better ones), a signature and the machine-readable lines.
 */
export function DataPage({
  portrait,
  firstVisit,
  cityCount,
  countryCount,
  className,
}: {
  /** Jessica's photo; a sketch is drawn while there isn't one. */
  portrait?: string;
  firstVisit: string;
  cityCount: number;
  countryCount: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mrz1, mrz2] = machineLines(firstVisit);

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--hx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    el.style.setProperty("--hy", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  return (
    <PassportPage side="right" title="Passport · Passeport" page={1} className={className}>
      <div ref={ref} onPointerMove={tilt} className="group/holo flex flex-1 flex-col">
        <div className="grid grid-cols-[38%_1fr] gap-4 sm:gap-5">
          <div className="relative self-start">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-surface ring-1 ring-black/10">
              {portrait ? (
                <Image
                  src={portrait}
                  alt="Passport photo of Jessica"
                  fill
                  sizes="(min-width: 1024px) 180px, 38vw"
                  className="object-cover contrast-[1.05] grayscale-[40%] sepia-[20%]"
                />
              ) : (
                <PortraitSketch className="absolute inset-0 h-full w-full" />
              )}
              {/* hologram */}
              <span
                aria-hidden
                className="absolute inset-0 opacity-45 mix-blend-overlay transition-opacity duration-300 group-hover/holo:opacity-90"
                style={{
                  backgroundImage:
                    "linear-gradient(115deg, transparent 22%, rgba(255,140,210,0.7) 36%, rgba(140,230,255,0.7) 47%, rgba(255,236,150,0.7) 58%, transparent 72%), radial-gradient(circle, rgba(255,255,255,0.4) 0 0.8px, transparent 1.4px)",
                  backgroundSize: "260% 260%, 9px 9px",
                  backgroundPosition: "var(--hx, 30%) var(--hy, 30%), 0 0",
                }}
              />
            </div>
            <Seal className="absolute -right-1 -bottom-6 sm:-right-5 w-[52%] -rotate-12 opacity-80 mix-blend-multiply" />
          </div>

          <dl className="grid grid-cols-2 content-start gap-x-3 gap-y-2">
            <Field label="Type" value="P" />
            <Field label="Code" value="ELS" />
            <Field label="Passport No. / N°" value={PASSPORT_NO} wide serial />
            <Field label="Surname / Nom" value="Wanderer" wide />
            <Field label="Given names / Prénoms" value="Jessica" wide />
            <Field label="Nationality / Nationalité" value="Citizen of Elsewhere" wide />
            <Field label="Medium / Médium" value="Watercolor" wide="phone" />
            <Field label="Paper / Papier" value="300gsm cold-press" wide="phone" />
          </dl>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
          <Field label="Occupation / Profession" value="Watercolor artist & travel photographer" wide />
          <Field label="Usually found / Lieu habituel" value="Down a random alley, sidetracked" wide />
          <Field label="Stamps / Tampons" value={`${cityCount} cities · ${countryCount} countries`} />
          <Field label="Date of issue / Délivrance" value={stampDate(firstVisit)} />
          <Field label="Valid until / Expiration" value="The white paint runs out" />
          <Field label="Authority / Autorité" value="Ministry of Wandering" />
        </dl>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
              Holder&rsquo;s signature / Signature du titulaire
            </p>
            <p className="font-script -mt-1 text-4xl leading-tight text-[#2f4a7a]">Jessica</p>
          </div>
          {/* the small ghost portrait */}
          <div className="relative aspect-[3/4] w-10 shrink-0 overflow-hidden rounded-[2px] opacity-30 grayscale">
            {portrait ? (
              <Image src={portrait} alt="" fill sizes="40px" className="object-cover" />
            ) : (
              <PortraitSketch className="absolute inset-0 h-full w-full" />
            )}
          </div>
        </div>

        <Ball n={1} className="top-[58px] -right-2" />
        <div className="relative mt-auto pt-4">
          <Cat page={1} className="bottom-[calc(100%-1.1rem)] left-[26%]" />
          <div className="rounded-[3px] bg-white/60 px-2 py-2">
            <svg viewBox="0 0 440 44" className="block w-full" aria-label="Machine-readable zone">
              {[mrz1, mrz2].map((line, i) => (
                <text
                  key={i}
                  x="4"
                  y={18 + i * 20}
                  textLength="432"
                  lengthAdjust="spacing"
                  fontSize="15"
                  fill="#2a2724"
                  style={{ fontFamily: "var(--font-dm-mono), ui-monospace, monospace" }}
                >
                  {line}
                </text>
              ))}
            </svg>
          </div>
          <p className="font-hand mt-1 text-right text-sm text-muted">
            &uarr; for machines. it says &ldquo;sidetracked by a cat&rdquo;
          </p>
        </div>

        <UvInk className="absolute top-2 left-0 w-[38%] text-center" color={UV.pink}>
          <svg viewBox="0 0 100 100" className="mx-auto mt-6 w-[70%]" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="50" cy="50" r="30" />
            <path d="M50 14 L56 44 L86 50 L56 56 L50 86 L44 56 L14 50 L44 44 Z" fill="currentColor" fillOpacity="0.25" />
          </svg>
          <span className="font-hand mt-1 block text-base leading-tight">
            If found, please return to the nearest art shop.
          </span>
        </UvInk>
      </div>
    </PassportPage>
  );
}

/** A boarding pass tucked into the booklet, peeking out of the top. */
export function BoardingPassTab({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex h-24 w-44 rotate-[4deg] flex-col rounded-t-md border border-black/10 bg-[#fbf7ec] px-3 pt-2 shadow-sm transition-transform duration-500 hover:-translate-y-3",
        className
      )}
    >
      <p className="font-mono text-[11px] leading-tight tracking-[0.2em] text-accent-deep">BOARDING PASS</p>
      <p className="mt-0.5 font-mono text-[11px] leading-tight font-medium tracking-[0.12em] text-foreground">HOME &rarr; ELSEWHERE</p>
      <p className="font-mono text-[11px] leading-tight tracking-[0.16em] text-muted">SEAT 1A</p>
    </div>
  );
}
