"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import { StampIcon, type StampIconName } from "@/components/ui/StampIcons";
import { PAGE, PASSPORT_NO, SERIAL_RED, TEAL, UV } from "./passport-data";

/* ---------- security printing ---------- */

/** Fine wavy lines, like the guilloché background printed on passport pages. */
function guilloche() {
  const waves: string[] = [];
  const wave = (amp: number, phase: number, period: number, y: number, color: string, opacity: number) => {
    let d = "";
    for (let x = 0; x <= 240; x += 4) {
      const yy = y + amp * Math.sin(((x + phase) / period) * Math.PI * 2);
      d += `${x === 0 ? "M" : "L"}${x} ${yy.toFixed(2)} `;
    }
    waves.push(`<path d='${d}' fill='none' stroke='${color}' stroke-opacity='${opacity}' stroke-width='0.6'/>`);
  };
  for (let i = 0; i < 6; i++) wave(6 + i, i * 14, 120, 30, TEAL, 0.11);
  for (let i = 0; i < 4; i++) wave(9 + i * 2, 60 + i * 20, 80, 30, "#c17f59", 0.08);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='60'>${waves.join("")}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const GUILLOCHE = guilloche();

/**
 * Filters for stamped ink (rough edges, patchy coverage), shared by every
 * stamp and seal on the page. Rendered once by the passport.
 */
export function InkDefs() {
  return (
    <svg className="absolute h-0 w-0" aria-hidden>
      <defs>
        <filter id="passport-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="9" result="blot" />
          <feColorMatrix in="blot" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.1 0 0 0 1.3" result="blotAlpha" />
          <feComposite in="rough" in2="blotAlpha" operator="in" />
        </filter>
        <linearGradient id="passport-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a9792f" />
          <stop offset="0.45" stopColor="#f3d98b" />
          <stop offset="0.6" stopColor="#c09040" />
          <stop offset="1" stopColor="#e8c66f" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ---------- pages ---------- */

/**
 * One page of the booklet: cream paper with guilloché lines and a faint
 * watermark, the page title and red passport number along the top, and a
 * violet wash that darkens it under the UV light (hidden ink sits above it).
 */
export function PassportPage({
  side,
  title,
  page,
  watermark,
  children,
  className,
}: {
  side: "left" | "right";
  title: string;
  page?: number;
  watermark?: StampIconName;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[10px] px-5 pt-4 pb-5 shadow-[0_14px_30px_-18px_rgba(0,0,0,0.45)] sm:px-8 sm:pt-5",
        side === "left" ? "md:rounded-r-none" : "md:rounded-l-none",
        className
      )}
      style={{ backgroundColor: PAGE }}
    >
      <span aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: GUILLOCHE }} />
      {watermark && (
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
          style={{ color: TEAL }}
        >
          <StampIcon name={watermark} />
        </span>
      )}
      {/* the curve of the page into the spine */}
      <span
        aria-hidden
        className={cn("pointer-events-none absolute inset-y-0 hidden w-12 md:block", side === "left" ? "right-0" : "left-0")}
        style={{
          background: `linear-gradient(to ${side === "left" ? "left" : "right"}, rgba(60,40,20,0.16), rgba(60,40,20,0))`,
        }}
      />

      <header className="relative flex items-baseline justify-between gap-3 border-b pb-2" style={{ borderColor: `${TEAL}33` }}>
        <p className="font-mono text-[9.5px] tracking-[0.18em] uppercase" style={{ color: TEAL }}>
          {title}
        </p>
        <p className="font-mono text-[10px] tracking-[0.12em]" style={{ color: SERIAL_RED }}>
          {PASSPORT_NO}
        </p>
      </header>

      <div className="relative mt-4 flex flex-1 flex-col">{children}</div>

      {page !== undefined && (
        <p className="relative mt-4 text-center font-mono text-[10px] text-muted-light">{page}</p>
      )}

      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 bg-[#1b0d40] opacity-0 mix-blend-multiply transition-opacity duration-700 group-data-[uv=on]/passport:opacity-90"
      />
    </section>
  );
}

/** Fluorescent ink that only shows when the UV light is on. */
export function UvInk({
  children,
  className,
  color = UV.green,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      aria-hidden
      data-uv-ink
      className={cn(
        "pointer-events-none z-20 opacity-0 transition-opacity duration-700 group-data-[uv=on]/passport:opacity-100",
        className
      )}
      style={{ color, filter: `drop-shadow(0 0 3px ${color}) drop-shadow(0 0 10px ${color}80)`, ...style }}
    >
      {children}
    </span>
  );
}

/* ---------- emblems ---------- */

/**
 * The made-up Republic's crest: a globe crossed by a paintbrush and a pencil,
 * inside a laurel, with a small sun on top. Gold on the cover, ink inside.
 */
export function Crest({ className, gold = false }: { className?: string; gold?: boolean }) {
  const stroke = gold ? "url(#passport-gold)" : "currentColor";
  const leaves: React.ReactNode[] = [];
  // Two branches climbing from the bottom of the globe up either side.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const deg = side < 0 ? 110 + i * 17 : 70 - i * 17;
      const a = (deg * Math.PI) / 180;
      const x = (60 + Math.cos(a) * 44).toFixed(2);
      const y = (64 + Math.sin(a) * 44).toFixed(2);
      leaves.push(
        <ellipse
          key={`${side}-${i}`}
          cx={x}
          cy={y}
          rx="6.5"
          ry="2.6"
          transform={`rotate(${deg + 90 - side * 28} ${x} ${y})`}
        />
      );
    }
  }
  return (
    <svg viewBox="0 0 120 124" className={cn("h-auto", className)} fill="none" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <g strokeWidth="1.4">{leaves}</g>
      {/* globe */}
      <circle cx="60" cy="62" r="26" strokeWidth="2" />
      <ellipse cx="60" cy="62" rx="11" ry="26" strokeWidth="1.2" />
      <path d="M34 62 H86 M38 49 Q60 54 82 49 M38 75 Q60 70 82 75" strokeWidth="1.2" />
      {/* paintbrush and pencil, crossed */}
      <path d="M31 93 L77 47" strokeWidth="3" />
      <path d="M77 47 L83 41" strokeWidth="4.4" />
      <path d="M83 41 Q90 31 95 27 Q92 35 86 44 Z" strokeWidth="1.4" fill={gold ? "url(#passport-gold)" : "currentColor"} />
      <path d="M89 93 L45 49" strokeWidth="3" />
      <path d="M45 49 L37 41 L47 44 Z" strokeWidth="1.4" />
      {/* sun */}
      <circle cx="60" cy="14" r="4.5" strokeWidth="1.4" />
      <path d="M60 4 V6.5 M60 21.5 V24 M50 14 H52.5 M67.5 14 H70 M53 7 L54.8 8.8 M65.2 19.2 L67 21 M67 7 L65.2 8.8 M54.8 19.2 L53 21" strokeWidth="1.2" />
      {/* ribbon */}
      <path d="M30 108 Q60 116 90 108 L86 116 Q60 122 34 116 Z" strokeWidth="1.3" />
    </svg>
  );
}

/** A round official seal, pressed half over the photo. */
export function Seal({ className, color = TEAL }: { className?: string; color?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg viewBox="0 0 100 100" className={cn("h-auto", className)} style={{ color }} fill="none" stroke="currentColor" aria-hidden>
      <defs>
        <path id={`${id}-ring`} d="M 50 50 m -36 0 a 36 36 0 1 1 72 0 a 36 36 0 1 1 -72 0" />
      </defs>
      <g filter="url(#passport-ink)">
        <circle cx="50" cy="50" r="46" strokeWidth="2.4" />
        <circle cx="50" cy="50" r="27" strokeWidth="1" />
        <text fill="currentColor" stroke="none" fontSize="9" letterSpacing="2.2" style={{ fontFamily: "var(--font-dm-mono), monospace" }}>
          <textPath href={`#${id}-ring`}>MINISTRY OF WANDERING · ELSEWHERE ·</textPath>
        </text>
        <path d="M50 36 L54 46 L64 46 L56 52 L59 62 L50 56 L41 62 L44 52 L36 46 L46 46 Z" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
