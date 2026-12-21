/**
 * Deterministic "topographic map" lines: a few hills, each a set of wobbly
 * concentric loops. Generated once at module load (no randomness, so the
 * server and client render the same paths). Coordinates are in a 1000x1000 box.
 */

type Pt = [number, number];

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Closed Catmull-Rom spline through the points, as cubic bezier segments. */
function closedSpline(pts: Pt[]): string {
  const n = pts.length;
  const at = (i: number) => pts[(i + n) % n];
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return `${d}Z`;
}

interface Hill {
  cx: number;
  cy: number;
  rings: number;
  start: number;
  gap: number;
  phase: number;
  squash: number;
}

const HILLS: Hill[] = [
  { cx: 190, cy: 230, rings: 9, start: 26, gap: 30, phase: 0.4, squash: 0.82 },
  { cx: 800, cy: 700, rings: 12, start: 22, gap: 32, phase: 2.1, squash: 0.9 },
  { cx: 900, cy: 110, rings: 6, start: 30, gap: 34, phase: 4.3, squash: 0.75 },
  { cx: 120, cy: 880, rings: 5, start: 40, gap: 36, phase: 5.6, squash: 0.85 },
];

function ring(h: Hill, k: number): string {
  const r = h.start + k * h.gap;
  // Outer rings wobble more, like contour lines spreading over rougher ground.
  const wobble = 0.08 + k * 0.012;
  const steps = 48;
  const pts: Pt[] = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const f =
      1 +
      wobble *
        (0.55 * Math.sin(3 * a + h.phase + k * 0.18) +
          0.3 * Math.sin(5 * a + h.phase * 1.7) +
          0.15 * Math.sin(8 * a + h.phase * 0.6 + k * 0.3));
    pts.push([h.cx + Math.cos(a) * r * f, h.cy + Math.sin(a) * r * f * h.squash]);
  }
  return closedSpline(pts);
}

export const CONTOUR_PATHS: string[] = HILLS.flatMap((h) =>
  Array.from({ length: h.rings }, (_, k) => ring(h, k))
);
