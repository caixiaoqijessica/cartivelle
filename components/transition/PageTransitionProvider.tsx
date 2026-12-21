"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useAnimate, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { PaperPlane } from "@/components/transition/PaperPlane";

type Phase = "idle" | "cover" | "wait" | "reveal";

interface CityTransition {
  /** Fly to a city page behind the paper-plane overlay. `label` is the city name shown on the sheet. */
  openCity: (slug: string, label?: string) => void;
  busy: boolean;
  phase: Phase;
}

const TransitionContext = createContext<CityTransition | null>(null);

// Flight path in viewport units (x in vw, y in vh): a cubic bezier that dips
// low on the left and climbs out past the top right.
const P = [
  [-14, 82],
  [28, 104],
  [58, 6],
  [116, 18],
] as const;

function bezier(t: number, axis: 0 | 1) {
  const u = 1 - t;
  return (
    u * u * u * P[0][axis] +
    3 * u * u * t * P[1][axis] +
    3 * u * t * t * P[2][axis] +
    t * t * t * P[3][axis]
  );
}

const TRAIL_D = `M${P[0][0]} ${P[0][1]} C${P[1][0]} ${P[1][1]} ${P[2][0]} ${P[2][1]} ${P[3][0]} ${P[3][1]}`;

/** Sample the curve into keyframes, with the plane's nose following the tangent. */
function flightKeyframes(steps = 24) {
  const vw = window.innerWidth / 100;
  const vh = window.innerHeight / 100;
  const x: string[] = [];
  const y: string[] = [];
  const rotate: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    x.push(`${bezier(t, 0)}vw`);
    y.push(`${bezier(t, 1)}vh`);
    const t2 = Math.min(1, t + 0.02);
    const t1 = Math.max(0, t2 - 0.04);
    const dx = (bezier(t2, 0) - bezier(t1, 0)) * vw;
    const dy = (bezier(t2, 1) - bezier(t1, 1)) * vh;
    rotate.push((Math.atan2(dy, dx) * 180) / Math.PI);
  }
  return { x, y, rotate };
}

const COVER_EASE = [0.7, 0, 0.25, 1] as const;

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState<string | undefined>();
  const target = useRef<string | null>(null);
  const phaseRef = useRef<Phase>("idle");
  phaseRef.current = phase;

  const reveal = useCallback(async () => {
    if (phaseRef.current === "reveal" || phaseRef.current === "idle") return;
    setPhase("reveal");
    await Promise.all([
      animate(
        "[data-sheet]",
        { x: ["0%", "106%"] },
        { duration: 0.75, ease: COVER_EASE }
      ),
      animate(
        "[data-sheet-content], [data-trail]",
        { opacity: 0 },
        { duration: 0.25 }
      ),
    ]);
    target.current = null;
    lenis?.start();
    setPhase("idle");
  }, [animate, lenis]);

  const openCity = useCallback(
    async (slug: string, cityLabel?: string) => {
      const href = `/city/${slug}`;
      if (phaseRef.current !== "idle") return;
      if (reduce || href === pathname) {
        router.push(href);
        return;
      }
      target.current = href;
      router.prefetch(href);
      setLabel(cityLabel);
      lenis?.stop();
      setPhase("cover");

      const flight = flightKeyframes();
      animate("[data-sheet]", { x: "-106%" }, { duration: 0 });
      animate("[data-sheet-content]", { opacity: 0 }, { duration: 0 });
      animate("[data-trail]", { opacity: 1 }, { duration: 0 });

      await Promise.all([
        animate(
          "[data-plane]",
          { x: flight.x, y: flight.y, rotate: flight.rotate, opacity: 1 },
          { duration: 1.05, ease: "linear" }
        ),
        animate(
          "[data-trail-draw]",
          { pathLength: [0, 1] },
          { duration: 1.05, ease: "linear" }
        ),
        animate(
          "[data-sheet]",
          { x: ["-106%", "0%"] },
          { duration: 0.95, ease: COVER_EASE, delay: 0.12 }
        ),
      ]);
      animate("[data-sheet-content]", { opacity: [0, 1] }, { duration: 0.3 });
      animate("[data-plane]", { opacity: 0 }, { duration: 0 });

      setPhase("wait");
      router.push(href);
    },
    [animate, lenis, pathname, reduce, router]
  );

  // Arrived: give the new page a beat to paint, then pull the sheet away.
  // If navigation never lands, reveal anyway rather than trapping the visitor.
  useEffect(() => {
    if (phase !== "wait") return;
    const arrived = pathname === target.current;
    const t = setTimeout(() => void reveal(), arrived ? 220 : 4000);
    return () => clearTimeout(t);
  }, [phase, pathname, reveal]);

  const active = phase !== "idle";

  return (
    <TransitionContext.Provider value={{ openCity, busy: active, phase }}>
      {children}

      <div
        ref={scope}
        aria-hidden={!active}
        className="fixed inset-0 z-[100] overflow-hidden"
        style={{
          visibility: active ? "visible" : "hidden",
          pointerEvents: active ? "auto" : "none",
        }}
      >
        {/* the paper sheet */}
        <div
          data-sheet
          className="paper-shadow absolute inset-y-0 -left-4 w-[calc(100%+2rem)]"
          style={{ transform: "translateX(-106%)" }}
        >
          <div className="torn-sides paper-grid paper-grain h-full w-full">
            <div
              data-sheet-content
              className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center opacity-0"
              role="status"
            >
              <p className="label-mono text-muted">Now boarding</p>
              {label && (
                <p className="heading-display text-5xl text-foreground md:text-7xl">
                  {label}
                </p>
              )}
              <p className="font-hand text-2xl text-accent-deep">
                unfolding the map&hellip;
              </p>
            </div>
          </div>
        </div>

        {/* dashed flight path, revealed behind the plane by an animated mask */}
        <svg
          data-trail
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <mask id="trail-mask" maskUnits="userSpaceOnUse">
              <motion.path
                data-trail-draw
                d={TRAIL_D}
                stroke="#fff"
                strokeWidth="6"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
              />
            </mask>
          </defs>
          <path
            d={TRAIL_D}
            stroke="#c17f59"
            strokeWidth="2"
            strokeDasharray="2 9"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            mask="url(#trail-mask)"
          />
        </svg>

        {/* the plane */}
        <div
          data-plane
          className="pointer-events-none absolute top-0 left-0 opacity-0"
        >
          <div className="h-16 w-24 -translate-x-1/2 -translate-y-1/2 drop-shadow-lg md:h-20 md:w-32">
            <PaperPlane />
          </div>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

/** Falls back to a plain push if used outside the provider. */
export function useCityTransition(): CityTransition {
  const ctx = useContext(TransitionContext);
  const router = useRouter();
  return (
    ctx ?? {
      openCity: (slug: string) => router.push(`/city/${slug}`),
      busy: false,
      phase: "idle",
    }
  );
}

/**
 * True once the page is visible: immediately on a normal load, or when the
 * transition sheet starts pulling away. Entrance animations wait for this so
 * they don't play hidden under the sheet.
 */
export function usePageArrived(): boolean {
  const ctx = useContext(TransitionContext);
  const visible = !ctx || ctx.phase === "idle" || ctx.phase === "reveal";
  // Latch: a page that has arrived stays arrived while the next flight covers it.
  const [arrived, setArrived] = useState(visible);
  useEffect(() => {
    if (visible) setArrived(true);
  }, [visible]);
  return arrived || visible;
}
