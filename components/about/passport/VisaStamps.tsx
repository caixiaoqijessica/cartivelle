"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Ball, Cat, CatAlley, MiddleSun, Tulle, WhitePaint } from "./EasterEggs";
import { PassportPage, UvInk } from "./PassportParts";
import {
  CONSTELLATIONS,
  STAMP_CAPTIONS,
  STAMP_INKS,
  UV,
  VISA_PAINT_NOTES,
  spokenDate,
  stampDate,
  type PassportEntry,
} from "./passport-data";

type Shape = "round" | "rect" | "oval" | "octagon" | "ticket";
const SHAPES: Shape[] = ["round", "rect", "oval", "octagon", "ticket"];

/** How wide each shape is, in % of the page. */
const WIDTH: Record<Shape, number> = { round: 31, rect: 44, oval: 44, octagon: 34, ticket: 44 };

/** Where the stamps land on a page (centre, in % of the stamp area): two loose columns. */
const SLOTS = [
  { x: 27, y: 9 }, { x: 72, y: 11 },
  { x: 30, y: 29 }, { x: 70, y: 30 },
  { x: 26, y: 49 }, { x: 70, y: 50 },
  { x: 31, y: 69 }, { x: 72, y: 70 },
  { x: 27, y: 89 }, { x: 70, y: 90 },
];

export const STAMPS_PER_PAGE = SLOTS.length;

/** The middle of the passport's eleven numbered pages. */
const MIDDLE_PAGE = 6;

/** Where each visa page hides its pool ball, clear of the page corners. */
const BALL_SPOT = [
  "bottom-0 left-[12%]",
  "bottom-0 left-0",
  "right-0 bottom-0",
  "right-[16%] bottom-0",
  "right-0 bottom-[16%]",
  "bottom-0 left-0",
];

/** The stamp area is 3:4; route drawings use these units. */
const AREA_W = 300;
const AREA_H = 400;

function hash(text: string) {
  let h = 7;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

const MONO = { fontFamily: "var(--font-dm-mono), ui-monospace, monospace" };
const BOLD = { fontFamily: "var(--font-inter), system-ui, sans-serif", fontWeight: 700 };

/** A font size that keeps a name inside `width` units. */
const fit = (text: string, width: number, max: number) => Math.min(max, width / (text.length * 0.62));

/** Where a stamp lands: its slot, nudged a little so the page doesn't look like a grid. */
function placement(entry: PassportEntry, order: number) {
  const h = hash(entry.slug);
  const slot = SLOTS[order];
  return { h, x: slot.x + ((h >> 6) % 7) - 3, y: slot.y + ((h >> 8) % 5) - 2 };
}

/**
 * A visa page: up to ten entry stamps, one per city, in the order they were
 * visited. The stamps thump down the first time the page is opened, and
 * each one links to that city's story.
 */
export function VisaPage({
  side,
  page,
  entries,
  noteIndex,
  active,
  enterDelay = 0,
  routeStart = false,
  routeEnd = false,
  className,
}: {
  side: "left" | "right";
  page: number;
  entries: PassportEntry[];
  noteIndex: number;
  /** This page has the first stamp of all (the route starts here). */
  routeStart?: boolean;
  /** This page has the latest stamp (the route ends here, for now). */
  routeEnd?: boolean;
  /** True once the page is open in front of the visitor: that is when the stamps come down. */
  active: boolean;
  /** Seconds to wait first, e.g. for the page turn to finish. */
  enterDelay?: number;
  className?: string;
}) {
  const reduce = !!useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  // Once stamped, a page stays stamped, even while it is being turned away.
  const paint = VISA_PAINT_NOTES[noteIndex];
  const [stamped, setStamped] = useState(active);
  if (active && !stamped) setStamped(true);

  return (
    <PassportPage side={side} title="Visas" page={page} watermark={side === "left" ? "plane" : "mountain"} className={className}>
      <motion.div className="relative mb-24 aspect-[3/4] w-full md:mb-0" initial="hidden" animate={stamped ? "shown" : "hidden"}>
        {entries.map((entry, i) => (
          <VisaStamp
            key={entry.slug}
            entry={entry}
            order={i}
            delay={enterDelay}
            reduce={reduce}
            idPrefix={uid}
          />
        ))}
        <RouteConstellation entries={entries} page={page} name={noteIndex} start={routeStart} end={routeEnd} />
        {page === MIDDLE_PAGE && <MiddleSun />}
        {routeEnd && <RefusedVisa nextSlot={entries.length} />}
        {entries.length === 0 && (
          <CatAlley>
            <p className="font-hand absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-2xl text-muted">
              Space for the next adventure.
            </p>
          </CatAlley>
        )}
      </motion.div>
      {paint && <WhitePaint className="bottom-0 left-1/2 -translate-x-1/2 text-xl whitespace-nowrap">{paint}</WhitePaint>}
      <Ball n={page} className={BALL_SPOT[noteIndex]} />
      <Cat page={page} className={side === "left" ? "right-0 bottom-0" : "bottom-0 left-0"} />
    </PassportPage>
  );
}

function VisaStamp({
  entry,
  order,
  delay,
  reduce,
  idPrefix,
}: {
  entry: PassportEntry;
  order: number;
  delay: number;
  reduce: boolean;
  idPrefix: string;
}) {
  const { h, x, y } = placement(entry, order);
  const shape = SHAPES[(h + order) % SHAPES.length];
  const ink = STAMP_INKS[(h >> 2) % STAMP_INKS.length];
  const rotate = (h % 25) - 12;
  const caption = STAMP_CAPTIONS[(h >> 4) % STAMP_CAPTIONS.length];

  return (
    <motion.div
      className="absolute mix-blend-multiply"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${WIDTH[shape]}%`,
        x: "-50%",
        y: "-50%",
        zIndex: order + 1,
      }}
      variants={{
        hidden: reduce ? { opacity: 0, rotate } : { opacity: 0, scale: 1.7, rotate: rotate + 10 },
        shown: {
          opacity: 0.9,
          scale: 1,
          rotate,
          transition: reduce
            ? { duration: 0.3, delay: delay + order * 0.04 }
            : { type: "spring", stiffness: 560, damping: 24, delay: delay + 0.1 + order * 0.11 },
        },
      }}
    >
      <Link
        href={`/city/${entry.slug}`}
        aria-label={`${entry.city}, ${entry.country}: ${entry.visited ? `visited ${spokenDate(entry.visited)}` : "date to come"}`}
        className="block rounded-md outline-offset-4"
        style={{ color: ink }}
      >
        <motion.span
          className="block"
          whileHover={reduce ? undefined : { scale: 1.07, rotate: -2 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
        >
          <StampArt shape={shape} entry={entry} caption={caption} idPrefix={idPrefix} />
          {entry.slug === "paris" && <Tulle />}
        </motion.span>
      </Link>
    </motion.div>
  );
}

/** A four-pointed star, for the constellation. */
function Star({ x, y, size }: { x: number; y: number; size: number }) {
  const k = size * 0.24;
  return (
    <path
      d={`M${x} ${y - size} L${x + k} ${y - k} L${x + size} ${y} L${x + k} ${y + k} L${x} ${y + size} L${x - k} ${y + k} L${x - size} ${y} L${x - k} ${y - k} Z`}
      fill="currentColor"
      stroke="none"
    />
  );
}

/** Where the refused visa goes on the last page: the next free slot, or across the middle if the page is full. */
function refusedVisaSpot(nextSlot: number) {
  const slot = SLOTS[nextSlot];
  return slot ? { x: slot.x, y: slot.y, width: 46 } : { x: 50, y: 52, width: 62 };
}

/**
 * Under UV: the route joining this page's stamps in the order they were
 * visited, drawn as a constellation with a name. Dashed lines carry it over
 * from the page before and on to the next; on the last page it heads for the
 * Trisolarans.
 */
function RouteConstellation({
  entries,
  page,
  name,
  start,
  end,
}: {
  entries: PassportEntry[];
  page: number;
  name: number;
  start: boolean;
  end: boolean;
}) {
  if (!entries.length) return null;
  const stars = entries.map((entry, i) => {
    const { x, y } = placement(entry, i);
    return { x: (x / 100) * AREA_W, y: (y / 100) * AREA_H };
  });
  const first = stars[0];
  const last = stars[stars.length - 1];
  // Each hop arcs upwards a little, like a flight path, so the zig-zag of the stamp grid softens.
  const route = stars
    .map((s, i) => {
      if (!i) return `M${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
      const p = stars[i - 1];
      const lift = Math.hypot(s.x - p.x, s.y - p.y) * 0.13;
      return `Q${((p.x + s.x) / 2).toFixed(1)} ${((p.y + s.y) / 2 - lift).toFixed(1)} ${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
    })
    .join(" ");

  // On the last page, the route runs on to the edge of the refused visa.
  let toUfo: { x: number; y: number } | null = null;
  if (end) {
    const spot = refusedVisaSpot(entries.length);
    const c = { x: (spot.x / 100) * AREA_W, y: (spot.y / 100) * AREA_H };
    const rx = (spot.width / 100) * AREA_W * 0.47;
    const ry = rx * 0.6;
    const dx = last.x - c.x;
    const dy = last.y - c.y;
    const d = Math.hypot(dx, dy) || 1;
    const r = (rx * ry) / Math.hypot(ry * (dx / d), rx * (dy / d)) + 8;
    toUfo = { x: c.x + (dx / d) * r, y: c.y + (dy / d) * r };
  }

  return (
    <UvInk className="absolute inset-0 z-20" color={UV.cyan}>
      <svg
        viewBox={`0 0 ${AREA_W} ${AREA_H}`}
        className="block h-full w-full overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={route} strokeWidth="1.3" />
        {!start && (
          <>
            <path d={`M-16 ${first.y - 22} L${first.x} ${first.y}`} strokeWidth="1.1" strokeDasharray="3 5" />
            <text x="-14" y={first.y - 28} fontSize="8" letterSpacing="1" fill="currentColor" stroke="none" style={MONO}>
              from p.{page - 1}
            </text>
          </>
        )}
        {!end && (
          <>
            <path d={`M${last.x} ${last.y} L${AREA_W + 16} ${last.y + 22}`} strokeWidth="1.1" strokeDasharray="3 5" />
            <text x={AREA_W + 14} y={last.y + 36} fontSize="8" letterSpacing="1" textAnchor="end" fill="currentColor" stroke="none" style={MONO}>
              to p.{page + 1} &rarr;
            </text>
          </>
        )}
        {toUfo && (
          <path d={`M${last.x} ${last.y} L${toUfo.x.toFixed(1)} ${toUfo.y.toFixed(1)}`} strokeWidth="1.1" strokeDasharray="3 5" />
        )}
        {stars.map((s, i) => (
          <Star key={i} x={s.x} y={s.y} size={(start && i === 0) || (end && i === stars.length - 1) ? 9 : 6} />
        ))}
        {start && (
          <text x={first.x} y={first.y - 14} fontSize="8" letterSpacing="1.4" textAnchor="middle" fill="currentColor" stroke="none" style={MONO}>
            DEPARTURE
          </text>
        )}
        <text x="0" y={AREA_H + 16} fontSize="8.5" letterSpacing="1.4" fill="currentColor" stroke="none" style={MONO}>
          FIG. {page - 3} &middot; {CONSTELLATIONS[name % CONSTELLATIONS.length].toUpperCase()}
        </text>
      </svg>
    </UvInk>
  );
}

/**
 * The one stamp that only shows under UV: the visa the Trisolarans refused
 * (they did say "Do not answer"). It sits where the next stamp would go.
 */
function RefusedVisa({ nextSlot }: { nextSlot: number }) {
  const spot = refusedVisaSpot(nextSlot);
  return (
    <UvInk
      className="absolute z-20 block"
      color={UV.pink}
      style={{
        left: `${spot.x}%`,
        top: `${spot.y}%`,
        width: `${spot.width}%`,
        transform: "translate(-50%, -50%) rotate(-9deg)",
      }}
    >
      <svg viewBox="0 0 220 140" className="block h-auto w-full overflow-visible" fill="none" stroke="currentColor">
        <g filter="url(#passport-ink)">
          <ellipse cx="110" cy="70" rx="104" ry="64" strokeWidth="3.2" />
          <ellipse cx="110" cy="70" rx="95" ry="55" strokeWidth="1.2" />
          {/* the saucer */}
          <path d="M97 56 Q110 38 123 56" strokeWidth="1.7" />
          <ellipse cx="110" cy="59" rx="25" ry="6.5" strokeWidth="1.9" />
          <path d="M103 67 L97 77 M117 67 L123 77" strokeWidth="1.2" strokeDasharray="2 2.5" />
          <g fill="currentColor" stroke="none" textAnchor="middle">
            <circle cx="99" cy="59.5" r="1.4" />
            <circle cx="110" cy="60.5" r="1.4" />
            <circle cx="121" cy="59.5" r="1.4" />
            <text x="110" y="30" fontSize="9" letterSpacing="3" style={MONO}>TRISOLARIS</text>
            <text x="110" y="95" fontSize="19" style={BOLD}>VISA REFUSED</text>
            <text x="110" y="109" fontSize="7.5" letterSpacing="1.8" style={MONO}>DO NOT ANSWER</text>
            <text x="110" y="120" fontSize="6.5" letterSpacing="1.4" style={MONO}>4 LIGHT YEARS</text>
          </g>
        </g>
      </svg>
    </UvInk>
  );
}

function StampArt({
  shape,
  entry,
  caption,
  idPrefix,
}: {
  shape: Shape;
  entry: PassportEntry;
  caption: string;
  idPrefix: string;
}) {
  const country = entry.country.toUpperCase();
  const date = entry.visited ? stampDate(entry.visited) : "DATE TO COME";

  if (shape === "round") {
    // The passport can be on the page twice (book and phone layouts), so ids carry a prefix.
    const id = `${idPrefix}-arc-${entry.slug}`;
    return (
      <svg viewBox="0 0 120 120" className="block h-auto w-full overflow-visible" fill="none" stroke="currentColor">
        <defs>
          <path id={`${id}-t`} d="M 22 60 A 38 38 0 0 1 98 60" />
          <path id={`${id}-b`} d="M 15 60 A 45 45 0 0 0 105 60" />
        </defs>
        <g filter="url(#passport-ink)">
          <circle cx="60" cy="60" r="56" strokeWidth="3" />
          <circle cx="60" cy="60" r="48" strokeWidth="1.2" />
          <g fill="currentColor" stroke="none">
            <text fontSize={fit(country, 90, 9)} letterSpacing="1.5" style={MONO}>
              <textPath href={`#${id}-t`} startOffset="50%" textAnchor="middle">{country}</textPath>
            </text>
            <text fontSize="7.5" letterSpacing="1.4" style={MONO}>
              <textPath href={`#${id}-b`} startOffset="50%" textAnchor="middle">{caption}</textPath>
            </text>
            <text x="60" y="64" fontSize={fit(entry.city, 64, 15)} textAnchor="middle" style={BOLD}>
              {entry.city.toUpperCase()}
            </text>
            <text x="60" y="78" fontSize="8" letterSpacing="1" textAnchor="middle" style={MONO}>{date}</text>
          </g>
          <path d="M26 60 H32 M88 60 H94" strokeWidth="1.2" />
        </g>
      </svg>
    );
  }

  if (shape === "oval") {
    return (
      <svg viewBox="0 0 170 104" className="block h-auto w-full overflow-visible" fill="none" stroke="currentColor">
        <g filter="url(#passport-ink)">
          <ellipse cx="85" cy="52" rx="82" ry="48" strokeWidth="3" />
          <ellipse cx="85" cy="52" rx="72" ry="39" strokeWidth="1.2" />
          <g fill="currentColor" stroke="none" textAnchor="middle">
            <text x="85" y="31" fontSize={fit(country, 100, 8.5)} letterSpacing="2" style={MONO}>{country}</text>
            <text x="85" y="57" fontSize={fit(entry.city, 118, 17)} style={BOLD}>{entry.city.toUpperCase()}</text>
            <text x="85" y="72" fontSize="9" letterSpacing="1.2" style={MONO}>{date}</text>
            <text x="85" y="84" fontSize="6.5" letterSpacing="1.6" style={MONO}>{caption}</text>
          </g>
        </g>
      </svg>
    );
  }

  if (shape === "octagon") {
    return (
      <svg viewBox="0 0 130 120" className="block h-auto w-full overflow-visible" fill="none" stroke="currentColor">
        <g filter="url(#passport-ink)">
          <path d="M38 4 H92 L126 38 V82 L92 116 H38 L4 82 V38 Z" strokeWidth="3" />
          <path d="M42 12 H88 L118 42 V78 L88 108 H42 L12 78 V42 Z" strokeWidth="1.1" />
          <g fill="currentColor" stroke="none" textAnchor="middle">
            <text x="65" y="34" fontSize={fit(country, 84, 8.5)} letterSpacing="1.6" style={MONO}>{country}</text>
            <text x="65" y="62" fontSize={fit(entry.city, 92, 16)} style={BOLD}>{entry.city.toUpperCase()}</text>
            <text x="65" y="78" fontSize="8.5" letterSpacing="1" style={MONO}>{date}</text>
            <text x="65" y="92" fontSize="6.5" letterSpacing="1.4" style={MONO}>{caption}</text>
          </g>
        </g>
      </svg>
    );
  }

  if (shape === "ticket") {
    return (
      <svg viewBox="0 0 170 96" className="block h-auto w-full overflow-visible" fill="none" stroke="currentColor">
        <g filter="url(#passport-ink)">
          <path
            d="M10 3 H160 A7 7 0 0 0 167 10 V40 A8 8 0 0 0 167 56 V86 A7 7 0 0 0 160 93 H10 A7 7 0 0 0 3 86 V56 A8 8 0 0 0 3 40 V10 A7 7 0 0 0 10 3 Z"
            strokeWidth="2.6"
          />
          <path d="M130 12 V84" strokeWidth="1.2" strokeDasharray="3 4" />
          <g fill="currentColor" stroke="none" textAnchor="middle">
            <text x="68" y="27" fontSize={fit(country, 100, 8.5)} letterSpacing="1.8" style={MONO}>{country}</text>
            <text x="68" y="52" fontSize={fit(entry.city, 106, 16)} style={BOLD}>{entry.city.toUpperCase()}</text>
            <text x="68" y="68" fontSize="9" letterSpacing="1.1" style={MONO}>{date}</text>
            <text x="68" y="81" fontSize="6.5" letterSpacing="1.4" style={MONO}>{caption}</text>
            <text x="148" y="48" fontSize="9" letterSpacing="2" style={MONO} transform="rotate(-90 148 48)">ENTRY</text>
          </g>
        </g>
      </svg>
    );
  }

  // rect
  return (
    <svg viewBox="0 0 170 100" className="block h-auto w-full overflow-visible" fill="none" stroke="currentColor">
      <g filter="url(#passport-ink)">
        <rect x="3" y="3" width="164" height="94" rx="8" strokeWidth="3" />
        <rect x="10" y="10" width="150" height="80" rx="4" strokeWidth="1.1" />
        <path d="M22 34 H148" strokeWidth="0.9" />
        <g fill="currentColor" stroke="none" textAnchor="middle">
          <text x="85" y="27" fontSize={fit(country, 120, 9)} letterSpacing="2" style={MONO}>{country}</text>
          <text x="85" y="57" fontSize={fit(entry.city, 128, 17)} style={BOLD}>{entry.city.toUpperCase()}</text>
          <text x="85" y="72" fontSize="9" letterSpacing="1.2" style={MONO}>&rarr; {date}</text>
          <text x="85" y="84" fontSize="6.5" letterSpacing="1.6" style={MONO}>{caption}</text>
        </g>
      </g>
    </svg>
  );
}
