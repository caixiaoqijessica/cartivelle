"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { PenWipe } from "@/components/motion/PenWipe";
import { StampIcon } from "@/components/ui/StampIcons";
import { PaperCloud } from "@/components/home/PaperCloud";
import { ease } from "@/lib/motion";
import { WELCOME_SEEN_KEY } from "@/lib/welcome";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Hold the finished line this long before the clouds part (ms). */
const HOLD_MS = 900;
/** Seconds for the clouds to clear the screen (normal / skipped). */
const PART_DURATION = 1.7;
const PART_DURATION_FAST = 1.1;
const PART_EASE = [0.65, 0, 0.35, 1] as const;

interface CloudSpot {
  /** Offset from this side's edge and from the top, in % of the sky. */
  x: number;
  y: number;
  /** Width in units of max(1vw, 1.2vh), so clouds stay big on tall phones. */
  w: number;
  variant: number;
  /** 0 = far (small, slow), 1 = near (big, fast, drawn on top). */
  depth: number;
  /** Bob height in px. */
  bob: number;
  flip?: boolean;
}

const LEFT: CloudSpot[] = [
  { x: -6, y: 2, w: 30, variant: 2, depth: 0.5, bob: 7 },
  { x: 16, y: -5, w: 26, variant: 0, depth: 0.6, bob: 6, flip: true },
  { x: -10, y: 29, w: 40, variant: 1, depth: 0.9, bob: 8 },
  { x: 21, y: 24, w: 30, variant: 2, depth: 0.7, bob: 6.5, flip: true },
  { x: -4, y: 57, w: 38, variant: 0, depth: 1, bob: 7.5 },
  { x: 23, y: 55, w: 32, variant: 1, depth: 0.8, bob: 9 },
  { x: 5, y: 80, w: 34, variant: 2, depth: 0.65, bob: 6 },
];

const RIGHT: CloudSpot[] = [
  { x: -4, y: -2, w: 34, variant: 1, depth: 0.55, bob: 6.5 },
  { x: 19, y: 6, w: 24, variant: 2, depth: 0.45, bob: 5, flip: true },
  { x: -8, y: 26, w: 38, variant: 0, depth: 0.95, bob: 8.5 },
  { x: 22, y: 30, w: 30, variant: 1, depth: 0.75, bob: 7, flip: true },
  { x: -6, y: 58, w: 36, variant: 2, depth: 0.85, bob: 7 },
  { x: 20, y: 60, w: 30, variant: 0, depth: 1, bob: 8, flip: true },
  { x: 2, y: 82, w: 36, variant: 1, depth: 0.6, bob: 6 },
];

/**
 * First-visit welcome. The header and paper stay in view; a bank of paper
 * clouds drifts in around "Welcome to Jessica's digital atlas" (written on in
 * pen script), then the clouds part to the sides and the globe spins in behind
 * them. Plays once per browser session; click, tap or any key parts the clouds
 * straight away.
 */
export function WelcomeIntro({ onReveal }: { onReveal: () => void }) {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const [skip, setSkip] = useState(false);
  const [written, setWritten] = useState(false);
  const [parting, setParting] = useState<false | "normal" | "fast">(false);
  const [gone, setGone] = useState(false);
  const revealed = useRef(false);
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;

  // Already seen this session: render nothing and start the globe now.
  useIsoLayoutEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(WELCOME_SEEN_KEY) === "1";
    } catch {}
    if (seen) {
      revealed.current = true;
      setSkip(true);
      onRevealRef.current();
    }
  }, []);

  const part = useCallback((speed: "normal" | "fast") => {
    if (revealed.current) return;
    revealed.current = true;
    try {
      sessionStorage.setItem(WELCOME_SEEN_KEY, "1");
    } catch {}
    setParting(speed);
    onRevealRef.current();
  }, []);

  // Hold the finished line for a moment, then part the clouds.
  useEffect(() => {
    if (!written) return;
    const t = setTimeout(() => part("normal"), reduce ? 1200 : HOLD_MS);
    return () => clearTimeout(t);
  }, [written, part, reduce]);

  // Any key skips ahead.
  useEffect(() => {
    if (skip || parting) return;
    const onKey = () => part("fast");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skip, parting, part]);

  // Unmount once the clouds have left.
  useEffect(() => {
    if (!parting) return;
    const seconds = reduce
      ? 0.7
      : (parting === "fast" ? PART_DURATION_FAST : PART_DURATION) + 0.4;
    const t = setTimeout(() => setGone(true), seconds * 1000);
    return () => clearTimeout(t);
  }, [parting, reduce]);

  // No page scrolling underneath while the clouds are up.
  useEffect(() => {
    if (skip || gone) return;
    if (parting) lenis?.start();
    else lenis?.stop();
  }, [skip, gone, parting, lenis]);
  useEffect(() => () => lenis?.start(), [lenis]);

  if (skip || gone) return null;

  return (
    <motion.div
      className="welcome-intro fixed inset-x-0 top-16 bottom-0 z-40 overflow-hidden xl:inset-x-[104px]"
      style={{
        cursor: parting ? "auto" : "pointer",
        pointerEvents: parting ? "none" : "auto",
      }}
      animate={{ opacity: reduce && parting ? 0 : 1 }}
      transition={{ duration: 0.6, ease }}
      onClick={() => part("fast")}
    >
      <CloudBank side={-1} spots={LEFT} parting={parting} reduce={!!reduce} />
      <CloudBank side={1} spots={RIGHT} parting={parting} reduce={!!reduce} />

      <motion.div
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
        animate={
          parting
            ? { opacity: 0, y: -28, filter: "blur(6px)" }
            : { opacity: 1, y: 0, filter: "blur(0px)" }
        }
        transition={{ duration: parting === "fast" ? 0.35 : 0.6, ease }}
      >
        {/* A soft dark clearing among the stars and clouds so the script stays legible. */}
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 h-[min(52%,440px)] w-[min(110%,1180px)] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(closest-side, rgba(22,24,33,0.92) 0%, rgba(22,24,33,0.75) 55%, rgba(22,24,33,0.3) 80%, rgba(22,24,33,0) 100%)",
          }}
        />

        <motion.span
          className="relative mb-5 h-10 w-10 text-accent"
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
        >
          <StampIcon name="compass" />
        </motion.span>

        <p className="relative font-script leading-[1.15] text-chalk">
          <PenWipe
            delay={0.6}
            duration={1}
            className="block px-[0.2em] text-4xl text-chalk-muted md:text-5xl"
          >
            Welcome to
          </PenWipe>
          <PenWipe
            delay={1.3}
            duration={1.8}
            onComplete={() => setWritten(true)}
            className="block px-[0.25em] pb-[0.1em] text-6xl md:text-8xl lg:text-9xl"
          >
            Jessica&rsquo;s digital atlas
          </PenWipe>
        </p>

        <svg
          viewBox="0 0 300 16"
          className="relative mt-2 h-4 w-[min(80vw,520px)] text-accent"
          fill="none"
          aria-hidden
        >
          <motion.path
            d="M4 10 C 60 2, 110 14, 160 8 S 250 4, 296 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: reduce ? 0 : 2.6, duration: 0.8, ease }}
          />
        </svg>
      </motion.div>

      <motion.p
        className="label-mono pointer-events-none absolute inset-x-0 bottom-8 z-20 text-center text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: parting ? 0 : 1 }}
        transition={{ delay: parting ? 0 : 1.6, duration: parting ? 0.3 : 0.8 }}
      >
        <span className="rounded-full bg-note/90 px-3 py-1">
          click anywhere to begin
        </span>
      </motion.p>
    </motion.div>
  );
}

function CloudBank({
  side,
  spots,
  parting,
  reduce,
}: {
  side: -1 | 1;
  spots: CloudSpot[];
  parting: false | "normal" | "fast";
  reduce: boolean;
}) {
  const duration = parting === "fast" ? PART_DURATION_FAST : PART_DURATION;

  return (
    <>
      {spots.map((s, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            [side < 0 ? "left" : "right"]: `${s.x}%`,
            top: `${s.y}%`,
            width: `calc(${s.w} * max(1vw, 1.2vh))`,
            zIndex: Math.round(s.depth * 10),
          }}
          initial={reduce ? false : { x: `${side * 14}vw`, opacity: 0 }}
          animate={
            reduce
              ? { opacity: 1 }
              : parting
                ? { x: `${side * (110 + s.depth * 40)}vw`, opacity: 1 }
                : { x: "0vw", opacity: 1 }
          }
          transition={
            parting
              ? { duration, ease: PART_EASE, delay: (1 - s.depth) * 0.18 }
              : { duration: 1.2, ease, delay: i * 0.06 }
          }
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -s.bob, 0] }}
            transition={{
              duration: 5 + (i % 4) * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <PaperCloud variant={s.variant} flip={(side > 0) !== !!s.flip} />
          </motion.div>
        </motion.div>
      ))}
    </>
  );
}
