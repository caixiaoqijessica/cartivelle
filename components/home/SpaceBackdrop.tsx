"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type TargetAndTransition,
  type Transition,
} from "framer-motion";
import { GLOBE_RADIUS_SHARE, type GlobeView } from "@/components/globe/globe-view";

/* Chalk on a night-blue page, with the site's watercolour pans. */
const CHALK = "#efe6d3";
const NIGHT = "#1a1d27";
const SKY = "#8fb3c9";
const TERRACOTTA = "#c17f59";
const ROSE = "#d49a8a";
const MUSTARD = "#d9b45a";
const KRAFT = "#e6cfa8";
const PAPER = "#fbf7ec";
const SAGE = "#9cb87a";
const STONE = "#b9b4aa";
const SHADOW = "#8d877d";

/* ---------- stars ---------- */

/** Small seeded random numbers, so the sky is the same on the server and in the browser. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A repeating tile of chalk stars, as a CSS background image. */
function starTile(seed: number, size: number, count: number, kind: "dust" | "stars") {
  const rand = seeded(seed);
  const at = () => (6 + rand() * (size - 12)).toFixed(1);
  let body = "";
  for (let i = 0; i < count; i++) {
    const x = at();
    const y = at();
    if (kind === "dust") {
      const r = (0.5 + rand() * 0.8).toFixed(2);
      const o = (0.2 + rand() * 0.5).toFixed(2);
      body += `<circle cx='${x}' cy='${y}' r='${r}' fill='${CHALK}' fill-opacity='${o}'/>`;
    } else if (rand() < 0.55) {
      // a quick hand-drawn "+"
      const a = (2.5 + rand() * 2.5).toFixed(1);
      const o = (0.45 + rand() * 0.4).toFixed(2);
      const tilt = (rand() * 20 - 10).toFixed(0);
      body += `<path transform='translate(${x} ${y}) rotate(${tilt})' d='M-${a} 0 H${a} M0 -${a} V${a}' stroke='${CHALK}' stroke-opacity='${o}' stroke-width='1.1' stroke-linecap='round'/>`;
    } else {
      // a four-point sparkle
      const s = (0.6 + rand() * 0.7).toFixed(2);
      const o = (0.55 + rand() * 0.4).toFixed(2);
      body += `<path transform='translate(${x} ${y}) scale(${s})' d='M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5 Z' fill='${CHALK}' fill-opacity='${o}'/>`;
    }
  }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>${body}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const STAR_DUST = starTile(7, 300, 70, "dust");
const STAR_SKETCH = starTile(21, 740, 38, "stars");

/** Twinkling sparkles, placed in % of the area. */
const TWINKLES = [
  [8, 14], [22, 6], [36, 18], [63, 9], [78, 4], [91, 16], [5, 46], [95, 52],
  [12, 78], [27, 91], [70, 93], [88, 84],
] as const;

/* ---------- planets (and everything else out there) ---------- */

interface Wash {
  d: string;
  color: string;
  opacity?: number;
  evenOdd?: boolean;
}

/** Drawn in order: the night sky first (to hide what's behind), then colour, then chalk. */
interface PlanetPart {
  sky?: string[];
  washes?: Wash[];
  ink?: string[];
  detail?: string[];
  /** A flame that flickers, or a glow that slowly brightens and fades. */
  pulse?: "flicker" | "glow";
}

export type PlanetName =
  | "moon"
  | "mars"
  | "jupiter"
  | "saturn"
  | "neptune"
  | "ufo"
  | "rocket"
  | "satellite"
  | "blackhole";

/** Anything floating in the sky that can be clicked: planets, the aliens, the rocket… */
interface Planet {
  name: PlanetName;
  label: string;
  /** The small line above the name on its note. */
  kicker?: string;
  /** What you get for trying to go there. */
  note: string;
  parts: PlanetPart[];
  /** Width in px on wide screens. */
  size: number;
  /** Height of its path: -1 top of the area, 1 bottom. */
  band: number;
  /** Where on its path it starts, in radians. */
  angle: number;
  /** How much of the globe's turn it follows: far things drift slower. */
  drift: number;
  /** Turn the whole drawing, in degrees. */
  tilt?: number;
  /** How it moves on the spot (keyframes); a slow bob when not given. */
  idle?: { x?: number[]; y?: number[]; rotate?: number[]; duration: number };
}

const circle = (cx: number, cy: number, r: number) =>
  `M${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} Z`;

const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx + rx} ${cy} A${rx} ${ry} 0 1 1 ${cx - rx} ${cy} A${rx} ${ry} 0 1 1 ${cx + rx} ${cy} Z`;

export const PLANETS: Planet[] = [
  {
    name: "moon",
    label: "The Moon",
    note: "Close enough to see, still can’t book it. Waiting on SpaceX to unlock interplanetary travel.",
    size: 84,
    band: -0.44,
    angle: 0.9,
    drift: 0.8,
    parts: [
      {
        sky: [circle(60, 60, 30)],
        washes: [
          { d: circle(60, 60, 30), color: "#b9b4aa", opacity: 0.85 },
          { d: circle(46, 48, 6), color: "#8d877d" },
          { d: circle(73, 66, 5), color: "#8d877d" },
          { d: circle(56.5, 80, 3.5), color: "#8d877d" },
        ],
        ink: [circle(60, 60, 30), circle(46, 48, 6), circle(73, 66, 5)],
        detail: [circle(56.5, 80, 3.5), circle(67.5, 42, 2.5), "M36 72 L44 80 M33 64 L44 75 M34 56 L40 62"],
      },
    ],
  },
  {
    name: "mars",
    label: "Mars",
    note: "Not open to visitors yet. Waiting on Elon Musk’s SpaceX to unlock interplanetary travel.",
    size: 104,
    band: 0.24,
    angle: 5.4,
    drift: 0.55,
    parts: [
      {
        sky: [circle(60, 60, 32)],
        washes: [
          { d: circle(60, 60, 32), color: TERRACOTTA, opacity: 0.9 },
          { d: "M46 31 Q60 25 74 31 Q67 37 60 36 Q53 37 46 31 Z", color: PAPER, opacity: 0.95 },
          { d: "M38 66 C50 60 62 72 82 62 L80 68 C62 76 50 66 40 72 Z", color: "#8f4f33", opacity: 0.6 },
        ],
        ink: [circle(60, 60, 32), "M46 31 Q60 25 74 31", "M38 66 C50 60 62 72 82 62"],
        detail: [circle(48, 50, 3), circle(73, 46, 2.2), circle(66, 82, 2.6), "M34 76 L40 82 M31 68 L39 76"],
      },
    ],
  },
  {
    name: "jupiter",
    label: "Jupiter",
    note: "No route here yet. I’ll go once SpaceX unlocks interplanetary travel.",
    size: 164,
    band: -0.66,
    angle: 4.7,
    drift: 0.4,
    parts: [
      {
        sky: [circle(60, 60, 40)],
        washes: [
          { d: circle(60, 60, 40), color: KRAFT, opacity: 0.9 },
          { d: "M25 42 Q60 39 95 42 L93 38 Q60 35 27 38 Z", color: ROSE, opacity: 0.6 },
          { d: "M22 48 Q60 44 98 48 L99.5 54 Q60 51 20.5 54 Z", color: TERRACOTTA, opacity: 0.6 },
          { d: "M20.5 66 Q60 63 99.5 66 L98 72 Q60 70 22 72 Z", color: MUSTARD, opacity: 0.7 },
          { d: ellipse(74, 70, 8, 4.5), color: TERRACOTTA, opacity: 0.95 },
        ],
        ink: [circle(60, 60, 40), "M22 48 Q60 44 98 48", "M20.5 54 Q60 51 99.5 54", "M20.5 66 Q60 63 99.5 66", "M22 72 Q60 70 98 72"],
        detail: ["M25 42 Q60 39 95 42", "M27 82 Q60 80 93 82", ellipse(74, 70, 8, 4.5)],
      },
    ],
  },
  {
    name: "saturn",
    label: "Saturn",
    note: "The rings will have to wait. SpaceX hasn’t unlocked interplanetary travel yet.",
    size: 188,
    band: 0.68,
    angle: 1.4,
    drift: 0.35,
    tilt: -16,
    parts: [
      // the back half of the rings, behind the planet
      {
        washes: [
          {
            d: "M8 60 A52 13 0 1 0 112 60 A52 13 0 1 0 8 60 Z M18 60 A42 9 0 1 1 102 60 A42 9 0 1 1 18 60 Z",
            color: KRAFT,
            opacity: 0.8,
            evenOdd: true,
          },
        ],
        ink: ["M8 60 A52 13 0 0 1 112 60"],
        detail: ["M18 60 A42 9 0 0 1 102 60"],
      },
      {
        sky: [circle(60, 60, 24)],
        washes: [
          { d: circle(60, 60, 24), color: MUSTARD, opacity: 0.85 },
          { d: "M37 54 Q60 52 83 54 L84 58 Q60 56 36 58 Z", color: ROSE, opacity: 0.6 },
        ],
        ink: [circle(60, 60, 24)],
        detail: ["M37 54 Q60 52 83 54", "M37 66 Q60 64 83 66"],
      },
      // the front half of the rings, across the planet
      {
        washes: [{ d: "M8 60 A52 13 0 0 0 112 60 L102 60 A42 9 0 0 1 18 60 Z", color: KRAFT, opacity: 0.85 }],
        ink: ["M8 60 A52 13 0 0 0 112 60"],
        detail: ["M18 60 A42 9 0 0 0 102 60"],
      },
    ],
  },
  {
    name: "neptune",
    label: "Neptune",
    note: "Bit far for a weekend trip. Waiting on SpaceX to unlock interplanetary travel.",
    size: 98,
    band: 0.02,
    angle: 2.2,
    drift: 0.25,
    parts: [
      {
        sky: [circle(60, 60, 28)],
        washes: [
          { d: circle(60, 60, 28), color: "#6f8fa8", opacity: 0.95 },
          { d: ellipse(52, 66, 6, 3.5), color: "#3f5a75", opacity: 0.9 },
          { d: "M44 48 Q56 45 70 48 L69 50 Q56 48 45 50 Z", color: PAPER, opacity: 0.8 },
          { d: "M33 58 Q60 54 87 58 L87 61 Q60 57 33 61 Z", color: SKY, opacity: 0.7 },
        ],
        ink: [circle(60, 60, 28), "M33 58 Q60 54 87 58"],
        detail: [ellipse(52, 66, 6, 3.5), "M44 48 Q56 45 70 48", "M38 74 L44 80 M35 67 L42 74"],
      },
    ],
  },
  {
    name: "ufo",
    label: "The Trisolarans",
    kicker: "4 light years away",
    note: "Asked if they take visitors. The reply just said “Do not answer.” Bit of a mixed message.",
    size: 112,
    band: -0.9,
    angle: 1.6,
    drift: 0.7,
    idle: { y: [0, -9, 0], rotate: [-5, 5, -5], duration: 6 },
    parts: [
      // the beam, under the saucer
      {
        pulse: "glow",
        washes: [
          { d: "M47 76 L73 76 L90 114 L30 114 Z", color: MUSTARD, opacity: 0.55 },
          { d: "M54 76 L66 76 L74 114 L46 114 Z", color: PAPER, opacity: 0.4 },
        ],
        detail: ["M47 76 L30 114", "M73 76 L90 114", "M31 114 Q60 119 89 114"],
      },
      // the glass dome, with the pilot
      {
        sky: ["M39 62 A21 21 0 0 1 81 62 Z"],
        washes: [
          { d: "M39 62 A21 21 0 0 1 81 62 Z", color: SKY, opacity: 0.35 },
          { d: ellipse(60, 53.5, 8, 9), color: SAGE, opacity: 0.95 },
          { d: "M53.5 52.5 Q56.5 49 59.3 53 Q56.2 55.2 53.5 52.5 Z", color: NIGHT, opacity: 1 },
          { d: "M66.5 52.5 Q63.5 49 60.7 53 Q63.8 55.2 66.5 52.5 Z", color: NIGHT, opacity: 1 },
        ],
        ink: ["M39 62 A21 21 0 0 1 81 62", ellipse(60, 53.5, 8, 9)],
        detail: [
          "M57 46 L55.8 43",
          "M63 46 L64.2 43",
          circle(55.6, 42.6, 1.1),
          circle(64.4, 42.6, 1.1),
          "M58.5 58.5 Q60 59.5 61.5 58.5",
          "M44 57 Q45 49 51 45",
        ],
      },
      // the saucer
      {
        sky: [ellipse(60, 69, 38, 9)],
        washes: [
          { d: ellipse(60, 69, 38, 9), color: STONE, opacity: 0.9 },
          { d: circle(36, 71.5, 2.2), color: MUSTARD, opacity: 1 },
          { d: circle(48, 73, 2.2), color: ROSE, opacity: 1 },
          { d: circle(60, 73.5, 2.2), color: MUSTARD, opacity: 1 },
          { d: circle(72, 73, 2.2), color: ROSE, opacity: 1 },
          { d: circle(84, 71.5, 2.2), color: MUSTARD, opacity: 1 },
        ],
        ink: [ellipse(60, 69, 38, 9), "M47 77.5 Q60 83 73 77.5"],
        detail: ["M24 67 Q60 73 96 67"],
      },
    ],
  },
  {
    name: "rocket",
    label: "The rocket",
    kicker: "Launch window · TBC",
    note: "Still in testing. I’ll book a seat once a few of them come back in one piece.",
    size: 88,
    band: 0.9,
    angle: 4.5,
    drift: 0.9,
    tilt: 40,
    idle: { x: [0, 7, 0], y: [0, -10, 0], duration: 5 },
    parts: [
      // the flame and puffs, behind everything
      {
        pulse: "flicker",
        washes: [
          { d: "M50 85 C50 100 56 112 60 120 C64 112 70 100 70 85 Z", color: MUSTARD, opacity: 1 },
          { d: "M54.5 85 C54.5 95 58 103 60 108 C62 103 65.5 95 65.5 85 Z", color: TERRACOTTA, opacity: 1 },
        ],
        detail: [
          "M50 85 C50 100 56 112 60 120 C64 112 70 100 70 85",
          circle(45, 112, 4),
          circle(76, 116, 3.2),
          circle(66, 128, 2.6),
        ],
      },
      // the fins
      {
        sky: ["M51 58 L36 84 L50 80 Z", "M69 58 L84 84 L70 80 Z"],
        washes: [
          { d: "M51 58 L36 84 L50 80 Z", color: TERRACOTTA, opacity: 0.9 },
          { d: "M69 58 L84 84 L70 80 Z", color: TERRACOTTA, opacity: 0.9 },
        ],
        ink: ["M51 58 L36 84 L50 80", "M69 58 L84 84 L70 80"],
      },
      // the body, nose cone, window and nozzle
      {
        sky: ["M60 14 C70 26 73 44 72 80 L48 80 C47 44 50 26 60 14 Z", "M52 80 L54 86 L66 86 L68 80 Z"],
        washes: [
          { d: "M60 14 C70 26 73 44 72 80 L48 80 C47 44 50 26 60 14 Z", color: PAPER, opacity: 0.92 },
          { d: "M60 14 C66 20 69 28 70.6 38 L49.4 38 C51 28 54 20 60 14 Z", color: TERRACOTTA, opacity: 0.9 },
          { d: circle(60, 53, 6.5), color: SKY, opacity: 0.9 },
          { d: "M52 80 L54 86 L66 86 L68 80 Z", color: SHADOW, opacity: 0.9 },
        ],
        ink: [
          "M60 14 C70 26 73 44 72 80 L48 80 C47 44 50 26 60 14 Z",
          "M49.4 38 L70.6 38",
          circle(60, 53, 6.5),
          "M52 80 L54 86 L66 86 L68 80",
        ],
        detail: [circle(60, 53, 3.8), "M48.5 70 L71.5 70", "M53 30 Q55 24 58.5 20"],
      },
    ],
  },
  {
    name: "satellite",
    label: "A satellite",
    kicker: "In orbit · just watching",
    note: "Been up here for years and seen everywhere I’ve been. Never once sent a postcard.",
    size: 112,
    band: 0.46,
    angle: 3.0,
    drift: 1,
    tilt: -18,
    idle: { y: [0, -6, 0], rotate: [-6, 6, -6], duration: 14 },
    parts: [
      // signal waves from the dish
      {
        pulse: "glow",
        detail: ["M52 22 Q60 16 68 22", "M47 15 Q60 6 73 15"],
      },
      {
        sky: [
          "M8 51 L38 51 L38 69 L8 69 Z",
          "M82 51 L112 51 L112 69 L82 69 Z",
          "M50 50 L70 50 L70 70 L50 70 Z",
          "M47 34 Q60 50 73 34 Z",
        ],
        washes: [
          { d: "M8 51 L38 51 L38 69 L8 69 Z", color: "#6f8fa8", opacity: 0.9 },
          { d: "M82 51 L112 51 L112 69 L82 69 Z", color: "#6f8fa8", opacity: 0.9 },
          { d: "M50 50 L70 50 L70 70 L50 70 Z", color: MUSTARD, opacity: 0.85 },
          { d: "M47 34 Q60 50 73 34 Z", color: PAPER, opacity: 0.9 },
        ],
        ink: [
          "M8 51 L38 51 L38 69 L8 69 Z",
          "M82 51 L112 51 L112 69 L82 69 Z",
          "M38 60 L50 60 M70 60 L82 60",
          "M50 50 L70 50 L70 70 L50 70 Z",
          "M47 34 Q60 50 73 34 Z",
          "M60 42 L60 50",
          "M60 41 L60 28",
        ],
        detail: [
          "M18 51 L18 69 M28 51 L28 69 M8 60 L38 60",
          "M92 51 L92 69 M102 51 L102 69 M82 60 L112 60",
          "M50 57 L57 50 M50 65 L65 50 M55 70 L70 55 M63 70 L70 63",
          circle(60, 27, 1.6),
          "M60 70 L60 80",
          circle(60, 81.6, 1.6),
        ],
      },
    ],
  },
  {
    name: "blackhole",
    label: "A black hole",
    kicker: "Shortcut · not advised",
    note: "Looks like a shortcut, but an hour near it is seven years back home. My postcards would arrive very late.",
    size: 128,
    band: -0.2,
    angle: 3.9,
    drift: 0.15,
    tilt: -10,
    idle: { y: [0, -4, 0], duration: 12 },
    parts: [
      // a faint glow all round
      { pulse: "glow", washes: [{ d: circle(60, 60, 46), color: MUSTARD, opacity: 0.16 }] },
      // the far side of the disc, behind the hole
      {
        washes: [
          {
            d: "M4 62 A56 10 0 1 0 116 62 A56 10 0 1 0 4 62 Z M30 62 A30 4.5 0 1 1 90 62 A30 4.5 0 1 1 30 62 Z",
            color: MUSTARD,
            opacity: 0.85,
            evenOdd: true,
          },
        ],
        detail: ["M4 62 A56 10 0 0 1 116 62"],
      },
      // the disc's light, bent up over the top and down under the bottom
      {
        washes: [
          { d: `${circle(60, 60, 34)} ${circle(60, 60, 23)}`, color: MUSTARD, opacity: 0.9, evenOdd: true },
          { d: `${circle(60, 60, 26.5)} ${circle(60, 60, 23)}`, color: PAPER, opacity: 0.95, evenOdd: true },
        ],
        detail: ["M28.6 50 A33 33 0 0 1 91.4 50", "M30.1 74 A33 33 0 0 0 89.9 74"],
      },
      // the hole: no outline, just nothing
      {
        sky: [circle(60, 60, 23)],
        washes: [{ d: circle(60, 60, 22), color: "#050609", opacity: 1 }],
      },
      // the near side of the disc, across the hole
      {
        washes: [
          { d: "M4 62 A56 10 0 0 0 116 62 L90 62 A30 4.5 0 0 1 30 62 Z", color: MUSTARD, opacity: 0.95 },
          { d: "M18 65 Q60 73 102 65 L100 67.5 Q60 75.5 20 67.5 Z", color: PAPER, opacity: 0.8 },
        ],
        ink: ["M4 62 A56 10 0 0 0 116 62"],
        detail: ["M30 62 A30 4.5 0 0 0 90 62"],
      },
      // bits of dust spiralling in
      { detail: ["M117 46 Q112 31 95 24", "M3 80 Q9 94 26 98", "M109 88 Q101 97 88 99"] },
    ],
  },
];

/* ---------- the backdrop ---------- */

/**
 * A night sky drawn in chalk behind the globe: a deep blue page with a faint
 * grid, two layers of stars that slide with the globe's turn (the far ones
 * slower), twinkles, and ink-and-watercolour planets,
 * a UFO, a rocket, a satellite and a black hole drifting on a far path. None of
 * them can be clicked directly (the globe's canvas is on top); the page
 * hit-tests them with `findPlanetAt`.
 */
export function SpaceBackdrop({
  show,
  view,
  hovered,
}: {
  /** The welcome is over: bring in the planets and the rest. */
  show: boolean;
  view: GlobeView;
  /** The planet under the pointer, drawn a little bigger and brighter. */
  hovered: PlanetName | null;
}) {
  const reduce = !!useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const width = useMotionValue(0);
  const height = useMotionValue(0);
  const stillTurn = useMotionValue(0);
  const stillTilt = useMotionValue(0);
  const stillZoom = useMotionValue(1);
  const turn = reduce ? stillTurn : view.turn;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => {
      width.set(el.clientWidth);
      height.set(el.clientHeight);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [width, height]);

  const inputs = useMemo(
    () =>
      reduce
        ? [stillTurn, stillTilt, stillZoom, width, height]
        : [view.turn, view.tilt, view.zoom, width, height],
    [reduce, stillTurn, stillTilt, stillZoom, view, width, height]
  );

  const dustPosition = useTransform(turn, (t) => `${(t * 28).toFixed(1)}px 0px`);
  const starPosition = useTransform(turn, (t) => `${(t * 70).toFixed(1)}px 0px`);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 isolate overflow-hidden [--space-scale:0.8] xl:[--space-scale:1]"
      style={{
        backgroundColor: NIGHT,
        backgroundImage: [
          "radial-gradient(ellipse at 50% 50%, rgba(68, 96, 128, 0.42) 0%, rgba(26, 29, 39, 0) 58%)",
          "radial-gradient(ellipse at 50% 50%, rgba(0, 0, 0, 0) 55%, rgba(8, 9, 14, 0.55) 100%)",
          `linear-gradient(to right, rgba(239, 230, 211, 0.035) 1px, transparent 1px)`,
          `linear-gradient(to bottom, rgba(239, 230, 211, 0.035) 1px, transparent 1px)`,
        ].join(", "),
        backgroundSize: "100% 100%, 100% 100%, 32px 32px, 32px 32px",
      }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ backgroundImage: STAR_DUST, backgroundPosition: dustPosition }}
      />
      <motion.div
        className="absolute inset-0"
        style={{ backgroundImage: STAR_SKETCH, backgroundPosition: starPosition }}
      />

      {TWINKLES.map(([left, top], i) => (
        <motion.svg
          key={i}
          viewBox="-6 -6 12 12"
          className="absolute h-3.5 w-3.5"
          style={{ left: `${left}%`, top: `${top}%` }}
          animate={reduce ? { opacity: 0.7 } : { opacity: [0.15, 0.95, 0.15], scale: [0.7, 1.15, 0.7] }}
          transition={{ duration: 2.6 + (i % 5) * 0.7, delay: i * 0.45, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5 Z" fill={CHALK} />
        </motion.svg>
      ))}

      <svg className="absolute h-0 w-0">
        <defs>
          <filter id="space-chalk" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="5" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" result="wobble" />
            <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="2" result="grain" />
            <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 0" result="grainAlpha" />
            <feComposite in="wobble" in2="grainAlpha" operator="in" />
          </filter>
          <filter id="space-wash" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="13" result="warp" />
            <feDisplacementMap in="SourceGraphic" in2="warp" scale="6" xChannelSelector="R" yChannelSelector="G" result="bled" />
            <feGaussianBlur in="bled" stdDeviation="0.6" result="soft" />
            <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="6" result="pigment" />
            <feColorMatrix in="pigment" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.7 0 0 0 1.15" result="pigmentAlpha" />
            <feComposite in="soft" in2="pigmentAlpha" operator="in" />
          </filter>
        </defs>
      </svg>

      <motion.div
        className="absolute inset-0 hidden md:block"
        initial={false}
        animate={{ opacity: show || reduce ? 1 : 0 }}
        transition={{ duration: 1.2, delay: show && !reduce ? 0.4 : 0 }}
      >
        {PLANETS.map((planet, i) => (
          <FloatingPlanet
            key={planet.name}
            planet={planet}
            index={i}
            inputs={inputs}
            reduce={reduce}
            hovered={hovered === planet.name}
          />
        ))}
      </motion.div>
    </div>
  );
}

/** A rocket flame that flickers from the nozzle, and a glow that breathes. */
const PULSES: Record<
  NonNullable<PlanetPart["pulse"]>,
  { animate: TargetAndTransition; transition: Transition }
> = {
  flicker: {
    animate: { scaleY: [0.85, 1.12, 0.92, 1.06, 0.85], opacity: [0.85, 1, 0.9, 1, 0.85] },
    transition: { duration: 0.7, repeat: Infinity, ease: "easeInOut" },
  },
  glow: {
    animate: { opacity: [0.45, 1, 0.45] },
    transition: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
  },
};

/** Where a planet sits for the globe's current turn: a wide, far path behind everything. */
function planetPoint(planet: Planet, turn: number, tilt: number, zoom: number, width: number, height: number) {
  const half = width / 2;
  const globeRadius = GLOBE_RADIUS_SHARE * height * Math.max(1, zoom * 0.85);
  const spread = Math.min(half * 0.93, Math.max(globeRadius * 1.6, half * 0.86));
  const ringRadius = spread * Math.sqrt(1 - (planet.band * 0.6) ** 2);
  const theta = planet.angle + turn * planet.drift;
  const depth = Math.cos(theta);
  const open = Math.min(0.08, Math.max(0.01, 0.03 - tilt * 0.15));
  return {
    x: half + ringRadius * Math.sin(theta),
    y: height / 2 + planet.band * (height / 2) * 0.92 + depth * open * height,
    depth,
  };
}

function usePlanetValue(
  planet: Planet,
  inputs: MotionValue<number>[],
  pick: (p: ReturnType<typeof planetPoint>) => number
) {
  return useTransform(inputs, (values: number[]) => {
    const [turn, tilt, zoom, width, height] = values;
    return pick(planetPoint(planet, turn, tilt, zoom, width, height));
  });
}

function FloatingPlanet({
  planet,
  index,
  inputs,
  reduce,
  hovered,
}: {
  planet: Planet;
  index: number;
  inputs: MotionValue<number>[];
  reduce: boolean;
  hovered: boolean;
}) {
  const x = usePlanetValue(planet, inputs, (p) => p.x);
  const y = usePlanetValue(planet, inputs, (p) => p.y);
  const scale = usePlanetValue(planet, inputs, (p) => 0.86 + 0.14 * p.depth);
  const opacity = usePlanetValue(planet, inputs, (p) => 0.72 + 0.28 * ((p.depth + 1) / 2));
  // Nearer things are drawn over farther ones when their paths cross.
  const zIndex = usePlanetValue(planet, inputs, (p) => Math.round((p.depth + 1) * 50));
  const { duration: idleDuration, ...idleKeyframes } = planet.idle ?? {
    y: [0, -6, 0],
    rotate: [0, 3, 0],
    duration: 9 + index * 1.7,
  };

  return (
    <motion.div
      className="absolute top-0 left-0 h-0 w-0 will-change-transform"
      style={{ x, y, scale, opacity, zIndex }}
    >
      <div
        data-planet={planet.name}
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
        style={{ width: `calc(${planet.size}px * var(--space-scale))` }}
      >
        <motion.div
          animate={reduce ? undefined : idleKeyframes}
          transition={{ duration: idleDuration, delay: index * 0.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.svg
            viewBox="0 0 120 120"
            className="block h-auto w-full overflow-visible"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ scale: hovered ? 1.1 : 1, filter: hovered ? "brightness(1.15)" : "brightness(1)" }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            {planet.parts.map((part, i) => (
              <g key={i} transform={planet.tilt ? `rotate(${planet.tilt} 60 60)` : undefined}>
                <motion.g
                  style={part.pulse === "flicker" ? { originY: 0 } : undefined}
                  animate={reduce || !part.pulse ? undefined : PULSES[part.pulse].animate}
                  transition={part.pulse ? PULSES[part.pulse].transition : undefined}
                >
                  {part.sky?.map((d, k) => <path key={k} d={d} fill={NIGHT} />)}
                  {part.washes && (
                    <g filter="url(#space-wash)" transform="translate(2 2.5)">
                      {part.washes.map((w, k) => (
                        <path
                          key={k}
                          d={w.d}
                          fill={w.color}
                          fillOpacity={w.opacity ?? 0.8}
                          fillRule={w.evenOdd ? "evenodd" : undefined}
                        />
                      ))}
                    </g>
                  )}
                  <g filter="url(#space-chalk)" stroke={CHALK}>
                    {part.ink?.map((d, k) => <path key={k} d={d} strokeWidth="1.8" />)}
                    {part.detail?.map((d, k) => <path key={k} d={d} strokeWidth="1.1" strokeOpacity="0.75" />)}
                  </g>
                </motion.g>
              </g>
            ))}
          </motion.svg>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ---------- clicking a planet ---------- */

/**
 * The planet under a screen point, if any. Planets hidden behind the globe
 * don't count: the globe's disc is worked out from the canvas and the zoom.
 */
export function findPlanetAt(
  root: HTMLElement,
  x: number,
  y: number,
  zoom: number
): PlanetName | null {
  const canvas = root.querySelector("canvas");
  if (canvas) {
    const r = canvas.getBoundingClientRect();
    const radius = GLOBE_RADIUS_SHARE * r.height * zoom;
    const dx = x - (r.left + r.width / 2);
    const dy = y - (r.top + r.height / 2);
    if (dx * dx + dy * dy < radius * radius) return null;
  }
  for (const el of root.querySelectorAll<HTMLElement>("[data-planet]")) {
    const b = el.getBoundingClientRect();
    if (b.width === 0) continue;
    if (x >= b.left && x <= b.right && y >= b.top && y <= b.bottom) {
      return el.dataset.planet as PlanetName;
    }
  }
  return null;
}

export interface PlanetNoteState {
  planet: PlanetName;
  x: number;
  y: number;
}

/** A taped note by the clicked planet: no flights there yet. */
export function PlanetNote({
  note,
  onClose,
}: {
  note: PlanetNoteState | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!note) return;
    const t = setTimeout(onClose, 6500);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [note, onClose]);

  const planet = note && PLANETS.find((p) => p.name === note.planet);
  const below = !!note && note.y < 300;

  return (
    <div aria-live="polite">
      <AnimatePresence>
        {note && planet && (
          <div
            key={`${note.planet}-${note.x}-${note.y}`}
            className="fixed z-40"
            style={{
              left: Math.min(Math.max(note.x, 140), window.innerWidth - 140),
              top: note.y,
              transform: below ? "translate(-50%, 18px)" : "translate(-50%, calc(-100% - 18px))",
            }}
          >
            <motion.div
              role="status"
              initial={{ opacity: 0, scale: 0.7, rotate: 6, y: below ? -10 : 10 }}
              animate={{ opacity: 1, scale: 1, rotate: 2, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              style={{ transformOrigin: below ? "50% 0%" : "50% 100%" }}
              className="paper-shadow relative w-60"
            >
              <div className="torn-edge bg-note px-4 pt-4 pb-5">
                <p className="label-mono text-muted">
                  {planet.kicker ?? "Next departure · TBC"}
                </p>
                <p className="heading-display mt-1 text-2xl leading-tight text-foreground">
                  {planet.label}
                </p>
                <p className="font-hand mt-1.5 text-base leading-snug text-accent-deep">
                  {planet.note}
                </p>
              </div>
              <span
                aria-hidden
                className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 bg-accent/45"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
