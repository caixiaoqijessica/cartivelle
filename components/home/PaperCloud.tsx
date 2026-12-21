import { cn } from "@/lib/utils";

/**
 * Original 2D cloud drawings for the night sky: a dusky fill a shade lighter
 * than the sky, a thin chalk outline, a deep shadow offset below and a couple
 * of chalk strokes for the puffs. All share a 200x100 box with a flat-ish base.
 */
const CLOUDS = [
  {
    body: "M28 84 A18 18 0 0 1 22 50 A24 24 0 0 1 62 34 A32 32 0 0 1 122 28 A26 26 0 0 1 164 46 A20 20 0 0 1 176 84 C130 88 72 88 28 84 Z",
    puffs: ["M58 52 A14 14 0 0 1 80 44", "M128 50 A12 12 0 0 1 146 56"],
  },
  {
    body: "M20 82 A16 16 0 0 1 30 54 A22 22 0 0 1 70 44 A28 28 0 0 1 120 40 A20 20 0 0 1 154 52 A18 18 0 0 1 184 70 A12 12 0 0 1 178 82 C130 86 70 86 20 82 Z",
    puffs: ["M84 60 A12 12 0 0 1 104 56", "M150 66 A9 9 0 0 1 164 70"],
  },
  {
    body: "M34 86 A20 20 0 0 1 30 48 A28 28 0 0 1 78 24 A32 32 0 0 1 136 30 A24 24 0 0 1 170 62 A14 14 0 0 1 168 86 C120 90 80 90 34 86 Z",
    puffs: ["M62 58 A15 15 0 0 1 86 48", "M118 52 A13 13 0 0 1 140 60"],
  },
] as const;

export const CLOUD_VARIANTS = CLOUDS.length;

export function PaperCloud({
  variant = 0,
  flip = false,
  className,
}: {
  variant?: number;
  flip?: boolean;
  className?: string;
}) {
  const cloud = CLOUDS[variant % CLOUDS.length];
  return (
    <svg
      viewBox="0 0 200 100"
      className={cn("block h-auto w-full overflow-visible", className)}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={cloud.body} transform="translate(4 5)" fill="#0e1016" />
      <path
        d={cloud.body}
        fill="#2b3040"
        stroke="#efe6d3"
        strokeOpacity="0.85"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
      {cloud.puffs.map((d) => (
        <path
          key={d}
          d={d}
          stroke="#efe6d3"
          strokeWidth="1.2"
          opacity="0.4"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
