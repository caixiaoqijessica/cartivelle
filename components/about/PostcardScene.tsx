"use client";

import { useId } from "react";
import { motion } from "framer-motion";

/* Watercolour pans, from the site palette (same as the globe sketches). */
const SKY = "#8fb3c9";
const TERRACOTTA = "#c17f59";
const ROSE = "#d49a8a";
const MUSTARD = "#d9b45a";
const SAGE = "#8fa58a";
const KRAFT = "#e6cfa8";
const PAPER = "#fbf7ec";

interface Wash {
  d: string;
  color: string;
  opacity?: number;
}

/**
 * One painted layer of the scene, in a 300x300 box.
 * `paper` shapes are left clean (as you would leave paper unpainted) so the
 * colours on top don't mix with the layer below; `washes` are the colour;
 * `ink` and `detail` are pen lines; `dashed` are dotted trails.
 */
interface LayerArt {
  /** Where the paint starts spreading from. */
  origin: [number, number];
  paper?: string[];
  washes: Wash[];
  ink: string[];
  detail?: string[];
  dashed?: string[];
}

const SUN = "M252 70 A24 24 0 1 1 204 70 A24 24 0 1 1 252 70 Z";
const CLOUD_BIG =
  "M44 100 C34 100 32 86 44 84 C44 72 60 68 68 76 C74 64 94 64 98 78 C110 76 116 88 108 96 C106 100 102 100 98 100 Z";
const CLOUD_SMALL =
  "M152 128 C144 128 144 118 152 117 C154 108 166 106 171 112 C176 104 190 106 191 116 C199 116 200 128 192 128 Z";
const HILLS_LINE = "M0 176 C30 152 70 156 104 168 C140 146 190 148 230 166 C258 156 284 156 300 164";

/** Back: sky, sun, clouds and far hills. */
const SKY_LAYER: LayerArt = {
  origin: [228, 70],
  washes: [
    { d: "M-10 -10 H310 V200 H-10 Z", color: SKY, opacity: 0.5 },
    { d: SUN, color: MUSTARD, opacity: 0.95 },
    { d: CLOUD_BIG, color: PAPER, opacity: 1 },
    { d: CLOUD_SMALL, color: PAPER, opacity: 1 },
    { d: `${HILLS_LINE} V210 H0 Z`, color: SAGE, opacity: 0.8 },
  ],
  ink: [SUN, CLOUD_BIG, CLOUD_SMALL, HILLS_LINE],
  detail: [
    "M228 34 V40 M228 100 V106 M192 70 H198 M258 70 H264 M203 45 L207 49 M249 91 L253 95 M203 95 L207 91 M249 49 L253 45",
  ],
};

const HOUSE = "M14 204 V148 H58 V204 Z";
const HOUSE_ROOF = "M10 148 L36 122 L62 148 Z";
const TOWER = "M66 204 V106 H96 V204 Z";
const SPIRE = "M62 106 L81 62 L100 106 Z";
const HALL = "M104 204 V150 H168 V204 Z";
const DOME = "M110 150 C110 122 162 122 162 150 Z";
const GABLE = "M176 204 V120 H182 V112 H188 V104 H194 V112 H200 V120 H206 V204 Z";
const ROW_1 = "M212 204 V158 L227 142 L242 158 V204 Z";
const ROW_2 = "M242 204 V150 L257 134 L272 150 V204 Z";
const ROW_3 = "M272 204 V166 H306 V204 Z";

/** Middle: a riverside skyline (an imagined old town, not a real place). */
const CITY_LAYER: LayerArt = {
  origin: [150, 210],
  paper: [HOUSE, HOUSE_ROOF, TOWER, SPIRE, HALL, DOME, GABLE, ROW_1, ROW_2, ROW_3],
  washes: [
    { d: "M-10 204 H310 V258 H-10 Z", color: SKY, opacity: 0.8 },
    { d: HOUSE, color: ROSE },
    { d: HOUSE_ROOF, color: TERRACOTTA },
    { d: TOWER, color: KRAFT, opacity: 0.95 },
    { d: SPIRE, color: SAGE },
    { d: HALL, color: MUSTARD, opacity: 0.7 },
    { d: DOME, color: TERRACOTTA },
    { d: GABLE, color: TERRACOTTA, opacity: 0.85 },
    { d: ROW_1, color: ROSE },
    { d: ROW_2, color: KRAFT, opacity: 0.95 },
    { d: ROW_3, color: MUSTARD, opacity: 0.8 },
  ],
  ink: [
    "M0 204 H300",
    "M14 204 V148 H58 V204",
    "M10 148 L36 122 L62 148",
    "M66 204 V106 H96 V204",
    "M62 106 L81 62 L100 106",
    "M89 124 A8 8 0 1 1 73 124 A8 8 0 1 1 89 124 Z",
    "M104 204 V150 H168 V204",
    "M110 150 C110 122 162 122 162 150",
    "M130 127 V116 H142 V127 M136 116 V108",
    "M176 204 V120 H182 V112 H188 V104 H194 V112 H200 V120 H206 V204",
    "M212 204 V158 L227 142 L242 158 V204",
    "M242 204 V150 L257 134 L272 150 V204",
    "M272 204 V166 H300",
  ],
  detail: [
    "M24 160 h8 v10 h-8 Z M40 160 h8 v10 h-8 Z M24 182 h8 v10 h-8 Z M40 204 V184 H50 V204",
    "M81 124 V119 M81 124 L85 127 M76 146 h10 v14 h-10 Z M76 172 h10 v14 h-10 Z",
    "M116 160 V204 M128 160 V204 M144 160 V204 M156 160 V204",
    "M185 132 h12 v10 h-12 Z M185 154 h12 v10 h-12 Z M185 176 h12 v10 h-12 Z",
    "M222 166 h10 v10 h-10 Z M223 204 V188 H231 V204",
    "M251 160 h12 v10 h-12 Z M251 180 h12 v10 h-12 Z",
    "M280 176 h8 v8 h-8 Z",
    "M20 222 q8 -4 16 0 t16 0 M120 238 q8 -4 16 0 t16 0 M222 220 q8 -4 16 0 t16 0",
  ],
};

const BANK = "M-10 258 C60 250 140 260 200 254 C250 250 280 254 310 252 V310 H-10 Z";
const PLANE = "M168 52 L234 28 L214 80 L199 62 Z";
const LAMP = "M32 168 H48 L45 158 H35 Z";

/** Front: the promenade railing, a lamp, flowers and a paper plane. */
const FRONT_LAYER: LayerArt = {
  origin: [40, 280],
  paper: [BANK, PLANE, LAMP],
  washes: [
    { d: BANK, color: KRAFT, opacity: 0.95 },
    { d: "M52 163 A12 12 0 1 1 28 163 A12 12 0 1 1 52 163 Z", color: MUSTARD, opacity: 0.55 },
    { d: LAMP, color: SAGE },
    { d: PLANE, color: ROSE, opacity: 0.85 },
    { d: "M95 276 A5 5 0 1 1 85 276 A5 5 0 1 1 95 276 Z", color: ROSE },
    { d: "M115 283 A5 5 0 1 1 105 283 A5 5 0 1 1 115 283 Z", color: TERRACOTTA },
    { d: "M255 272 A5 5 0 1 1 245 272 A5 5 0 1 1 255 272 Z", color: MUSTARD },
    { d: "M275 280 A4 4 0 1 1 267 280 A4 4 0 1 1 275 280 Z", color: ROSE },
  ],
  ink: [
    "M0 258 C60 250 140 260 200 254 C250 250 280 254 300 252",
    "M0 236 C100 234 200 238 300 235",
    "M40 256 V168",
    LAMP,
    "M40 158 V152",
    PLANE,
    "M199 62 L234 28 M199 62 L195 75 L206 68",
  ],
  detail: [
    "M0 249 C100 247 200 250 300 248",
    "M20 236 V256 M60 235 V255 M100 235 V256 M140 236 V256 M180 236 V255 M220 237 V255 M260 236 V254",
    "M90 282 V294 M110 289 V298 M250 278 V290 M271 285 V294",
    "M104 48 q6 -6 12 0 q6 -6 12 0 M136 30 q4 -4 8 0 q4 -4 8 0",
  ],
  dashed: ["M60 146 C86 122 112 98 136 82 S160 62 170 58"],
};

const LAYERS = [SKY_LAYER, CITY_LAYER, FRONT_LAYER];

const SPREAD_EASE = [0.3, 0.6, 0.3, 1] as const;
const DRAW_EASE = [0.45, 0.05, 0.35, 1] as const;

/**
 * An ink-and-watercolour riverside town that paints itself in one layer at a
 * time: `layers` = 0 is bare paper, 1 the sky, 2 the town, 3 the foreground.
 * Each layer's colour spreads out from one spot like a wet wash, then the
 * ink is drawn over it.
 */
export function PostcardScene({ layers, reduce }: { layers: number; reduce: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ids = { ink: `${id}-ink`, wash: `${id}-wash`, edge: `${id}-edge` };

  return (
    <svg
      viewBox="0 0 300 300"
      className="block h-full w-full text-[#3d3630]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <defs>
        {/* Ink: a slight wobble plus grain. */}
        <filter id={ids.ink} filterUnits="userSpaceOnUse" x="-40" y="-40" width="380" height="380">
          <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="wobble" />
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="7" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.4 0 0 0 0.05" result="grainAlpha" />
          <feComposite in="wobble" in2="grainAlpha" operator="in" />
        </filter>
        {/* Watercolour: wandering, bleeding edges and patchy pigment. */}
        <filter id={ids.wash} filterUnits="userSpaceOnUse" x="-40" y="-40" width="380" height="380">
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" seed="11" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="12" xChannelSelector="R" yChannelSelector="G" result="bled" />
          <feGaussianBlur in="bled" stdDeviation="1" result="soft" />
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="pigment" />
          <feColorMatrix in="pigment" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.8 0 0 0 1.2" result="pigmentAlpha" />
          <feComposite in="soft" in2="pigmentAlpha" operator="in" />
        </filter>
        {/* A ragged, soft edge for the spreading wet wash. */}
        <filter id={ids.edge} filterUnits="userSpaceOnUse" x="-80" y="-80" width="460" height="460">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="9" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="70" xChannelSelector="R" yChannelSelector="G" result="ragged" />
          <feGaussianBlur in="ragged" stdDeviation="3" />
        </filter>
      </defs>

      {LAYERS.map((art, i) => (
        <PaintedLayer
          key={i}
          art={art}
          shown={layers > i}
          reduce={reduce}
          maskId={`${id}-mask-${i}`}
          ids={ids}
        />
      ))}
    </svg>
  );
}

function PaintedLayer({
  art,
  shown,
  reduce,
  maskId,
  ids,
}: {
  art: LayerArt;
  shown: boolean;
  reduce: boolean;
  maskId: string;
  ids: { ink: string; wash: string; edge: string };
}) {
  const [ox, oy] = art.origin;
  // Painting in is slow and wet; un-ticking wipes the layer away quickly.
  const spread = { duration: reduce ? 0 : shown ? 1.7 : 0.4, ease: SPREAD_EASE };

  const line = (d: string, i: number, width: number, offset: number) => (
    <motion.path
      key={`${offset}-${i}`}
      d={d}
      strokeWidth={width}
      initial={false}
      animate={{ pathLength: shown ? 1 : 0, opacity: shown ? 1 : 0 }}
      transition={{
        pathLength: {
          duration: reduce ? 0 : shown ? 1.1 : 0.3,
          delay: reduce || !shown ? 0 : 0.35 + (offset + i) * 0.06,
          ease: DRAW_EASE,
        },
        opacity: { duration: reduce ? 0 : 0.2, delay: reduce || !shown ? 0 : 0.35 + (offset + i) * 0.06 },
      }}
    />
  );

  return (
    <g>
      <mask id={maskId} maskUnits="userSpaceOnUse" x="-40" y="-40" width="380" height="380">
        <motion.circle
          cx={ox}
          cy={oy}
          fill="white"
          filter={`url(#${ids.edge})`}
          initial={false}
          animate={{ r: shown ? 470 : 0 }}
          transition={spread}
        />
      </mask>

      <g mask={`url(#${maskId})`}>
        {art.paper?.map((d, i) => <path key={i} d={d} fill={PAPER} />)}
        {/* Laid in slightly off the ink, as a quick painting would be. */}
        <g filter={`url(#${ids.wash})`} transform="translate(3 4)">
          {art.washes.map((w, i) => (
            <path
              key={i}
              d={w.d}
              fill={w.color}
              fillOpacity={w.opacity ?? 0.75}
              stroke={w.color}
              strokeOpacity={0.85}
              strokeWidth={2}
            />
          ))}
        </g>
      </g>

      <g filter={`url(#${ids.ink})`} stroke="currentColor">
        {art.ink.map((d, i) => line(d, i, 2.2, 0))}
        {art.detail?.map((d, i) => line(d, i, 1.3, art.ink.length))}
        {art.dashed?.map((d) => (
          <motion.path
            key={d}
            d={d}
            strokeWidth={1.6}
            strokeDasharray="4 6"
            initial={false}
            animate={{ opacity: shown ? 0.8 : 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: reduce || !shown ? 0 : 1.2 }}
          />
        ))}
      </g>
    </g>
  );
}
