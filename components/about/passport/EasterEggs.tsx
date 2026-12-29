"use client";

/**
 * The passport's secrets, all from Jessica's own life: the cats she follows, the white
 * paint she always needs, a show whose film locations she visits, playing pool at BUCS,
 * and a sun on the middle page.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { UvInk } from "./PassportParts";
import { OFFICER_BLUE, SERIAL_RED, UV } from "./passport-data";

/* ---------- what the visitor has found so far ---------- */

/** The pages the cat runs to, in order. The last one is the alley. */
const CAT_TRAIL = [1, 4, 7, 9];
const ALLEY_PAGE = CAT_TRAIL[CAT_TRAIL.length - 1];
const BALLS = 9;

interface Eggs {
  /** How far along CAT_TRAIL the cat is. */
  catStep: number;
  followCat: () => void;
  /** Balls potted so far, in order. */
  potted: number;
  /** Pots a ball if it's the next one; says whether it went in. */
  pot: (n: number) => boolean;
  rerack: () => void;
  /** Said under the passport, and read out to screen readers. */
  message: string;
}

const EggContext = createContext<Eggs | null>(null);

function useEggs() {
  const eggs = useContext(EggContext);
  if (!eggs) throw new Error("Easter eggs only work inside EasterEggs");
  return eggs;
}

export function EasterEggs({ children }: { children: React.ReactNode }) {
  const [catStep, setCatStep] = useState(0);
  const [potted, setPotted] = useState(0);
  const [message, setMessage] = useState("");

  const followCat = useCallback(() => {
    const next = Math.min(catStep + 1, CAT_TRAIL.length - 1);
    setCatStep(next);
    setMessage(`The cat ran off to page ${CAT_TRAIL[next]}.`);
  }, [catStep]);

  const pot = useCallback(
    (n: number) => {
      if (n !== potted + 1) {
        setMessage(`Lowest ball first: look for the ${potted + 1}.`);
        return false;
      }
      setPotted(n);
      setMessage(n === BALLS ? "Nine-ball! That's the rack." : `${n} down. Now find the ${n + 1}.`);
      return true;
    },
    [potted]
  );

  const rerack = useCallback(() => {
    setPotted(0);
    setMessage("");
  }, []);

  const value = useMemo(
    () => ({ catStep, followCat, potted, pot, rerack, message }),
    [catStep, followCat, potted, pot, rerack, message]
  );
  return <EggContext.Provider value={value}>{children}</EggContext.Provider>;
}

/** The line under the passport: where the cat went, and the balls potted so far. */
export function EggStatus() {
  const { message, potted } = useEggs();
  return (
    <div className="mt-3 flex min-h-9 flex-wrap items-center justify-center gap-x-4 gap-y-2">
      {potted > 0 && (
        <span aria-hidden className="flex gap-1">
          {Array.from({ length: BALLS }, (_, i) => (
            <span key={i} className={cn("h-5 w-5 transition-opacity duration-500", i < potted ? "opacity-100" : "opacity-20")}>
              <BallArt n={i + 1} />
            </span>
          ))}
        </span>
      )}
      <p role="status" className="font-hand text-lg text-accent-deep">
        {message}
      </p>
    </div>
  );
}

/* ---------- 1. follow the cat ---------- */

const INK = "#2b2724";

/** A sitting cat in black ink. Its eyes catch the UV light. */
export function CatArt({ className }: { className?: string }) {
  return (
    <span className={cn("relative block", className)}>
      <svg viewBox="0 0 60 72" className="block h-full w-full overflow-visible" aria-hidden>
        <path
          d="M43 64c13 1 17-9 12-17-2-4-7-4-7 0 0 3 3 3 3 7 0 3-3 5-8 4"
          fill="none"
          stroke={INK}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M18 13 17 2l9 6.5a16 16 0 0 1 9 0L44 2l-1 11c3 4 3 11-2 15 7 6 10 19 6 38H14c-4-19-1-32 6-38-5-4-5-11-2-15Z"
          fill={INK}
        />
        <g fill="#f2c14e">
          <ellipse cx="25" cy="18" rx="2.6" ry="3.2" />
          <ellipse cx="36" cy="18" rx="2.6" ry="3.2" />
        </g>
        <path d="M25 16v4M36 16v4" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M29 23h3l-1.5 1.8Z" fill="#d98c8c" />
        <path d="M20 23l-9-1M20 25l-9 2M41 23l9-1M41 25l9 2" stroke={INK} strokeWidth=".7" />
        <path d="M24 66V52M37 66V52" stroke="#f8f2e4" strokeWidth=".8" opacity=".5" />
      </svg>
      <UvInk className="absolute inset-0" color={UV.green}>
        <svg viewBox="0 0 60 72" className="block h-full w-full" fill="currentColor">
          <ellipse cx="25" cy="18" rx="2.6" ry="3.2" />
          <ellipse cx="36" cy="18" rx="2.6" ry="3.2" />
        </svg>
      </UvInk>
    </span>
  );
}

/** One paw print, about 20 units across, centred on x, y. */
function Paw({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} fill={INK}>
      <path d="M0 0c4 0 7 4 6 7s-4 2-6 2-5 1-6-2 2-7 6-7Z" />
      <ellipse cx="-7.5" cy="-2" rx="2" ry="3" transform="rotate(-25 -7.5 -2)" />
      <ellipse cx="-2.8" cy="-6" rx="2" ry="3.2" />
      <ellipse cx="2.8" cy="-6" rx="2" ry="3.2" />
      <ellipse cx="7.5" cy="-2" rx="2" ry="3" transform="rotate(25 7.5 -2)" />
    </g>
  );
}

/** The cat, if it's on this page, or the paw prints it left when it ran off. */
export function Cat({ page, className }: { page: number; className?: string }) {
  const { catStep, followCat } = useEggs();
  const reduce = !!useReducedMotion();
  const stop = CAT_TRAIL.indexOf(page);
  if (stop < 0 || page === ALLEY_PAGE || stop > catStep) return null;
  const here = stop === catStep;

  return (
    <div className={cn("absolute z-20 h-12 w-40", className)}>
      <AnimatePresence>
        {here && (
          <motion.button
            type="button"
            onClick={followCat}
            aria-label="A cat. Follow it."
            className="absolute bottom-0 left-1/2 -ml-6 block h-12 w-12 px-1.5 outline-offset-4"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: 90, y: -6, scaleX: 0.7 }}
            whileHover={reduce ? undefined : { rotate: [0, -5, 4, 0] }}
            transition={{ duration: 0.45 }}
          >
            <CatArt className="h-full" />
          </motion.button>
        )}
      </AnimatePresence>
      {!here && (
        <div aria-hidden className="absolute inset-0 opacity-60">
          <svg viewBox="0 0 200 60" className="h-full w-full">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.g
                key={i}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.13, duration: 0.15 }}
              >
                <Paw x={22 + i * 31} y={(i % 2 ? 24 : 42) - i} turn={82} />
              </motion.g>
            ))}
          </svg>
        </div>
      )}
    </div>
  );
}

/** Page 9: blank until the cat has been followed here, then the alley it led to. */
export function CatAlley({ children }: { children: React.ReactNode }) {
  const { catStep } = useEggs();
  const reduce = !!useReducedMotion();
  if (catStep < CAT_TRAIL.length - 1) return <>{children}</>;

  return (
    <motion.figure
      className="absolute inset-0"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: reduce ? 0 : 0.5 }}
    >
      <svg
        viewBox="0 0 300 400"
        className="block h-full w-full"
        role="img"
        aria-label="A narrow alley with washing hung across it. A granny stands in the doorway of her tiny shop, and the cat sits outside."
        fill="none"
        stroke={OFFICER_BLUE}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* the walls, closing in on a bright gap at the far end */}
        <path d="M8 24v336l98-72V108Z" fill="#c98f5e" fillOpacity=".3" />
        <path d="M292 12v352l-134-76V104Z" fill="#8fa9a5" fillOpacity=".3" />
        <path d="M106 108v180h52V104" fill="#f7d98b" fillOpacity=".5" />
        <path d="M116 288v-92a16 18 0 0 1 32 0v92" fill="#fff4cf" />
        <path d="M8 360l98-72h52l134 76" fill="#d9c9a5" fillOpacity=".5" />
        <path d="M60 322h108M34 341h170M80 307h70M118 322l-8 19M150 322l12 19M104 307l-6 15M132 307l3 15" strokeWidth=".8" opacity=".55" />
        {/* windows and a lamp on the left */}
        <path d="M30 118v56l28 4v-48ZM44 124v52M30 146l28 6M72 142v40l18 3v-36Z" fill="#fff4cf" fillOpacity=".7" />
        <path d="M24 176l42 6v6l-42-6Z" fill="#a8402f" fillOpacity=".5" />
        <path d="M30 176c-4-9 3-13 6-6 1-10 9-9 8 0 4-7 11-3 7 5" stroke="#3d6b4f" />
        <path d="M80 206h14M94 206v6M88 212h12l-2 16h-8Z" fill="#f2c14e" fillOpacity=".9" />
        {/* washing across the alley */}
        <path d="M44 74Q140 112 250 58" />
        <path d="M84 87l-2 28 20 3 2-27ZM122 95l-3 10 6 1-1 22 18 1v-22l6-1-3-11ZM166 90l3 30 9-1 1-16 3 16 9-2-4-31Z" fill="#f8f2e4" />
        {/* granny's shop on the right */}
        <path d="M184 176l100-22v28l-100 16Z" fill="#a8402f" fillOpacity=".75" />
        <path d="M204 172v23M224 167v25M244 163v26M264 158v27" stroke="#f8f2e4" strokeWidth="6" />
        <path d="M184 198c4 7 12 6 16-2 4 7 13 6 17-3 4 7 13 6 17-3 4 7 13 6 17-3 4 7 13 6 17-3 3 6 12 5 16-2" />
        <path d="M242 208v130l42 22V202Z" fill="#6b4a3a" fillOpacity=".55" />
        <path d="M188 214v64l42 14v-82Z" fill="#fff4cf" />
        <path d="M188 246l42 8M196 246v-14h8v16M210 249v-18h10v20M196 272v-12h9v15M212 278v-14h9v17" strokeWidth="1.1" />
        {/* granny */}
        <g>
          <path d="M247 346c-3-26 0-50 15-54 16 4 19 30 16 62Z" fill="#7a5a94" />
          <path d="M253 312c4 8 14 10 22 4M255 326h16" stroke="#f8f2e4" strokeWidth="1.1" />
          <circle cx="262" cy="280" r="11" fill="#f3d3b4" />
          <path d="M251 279c-1-14 23-15 22 0-4-7-17-8-22 0Z" fill="#f4f1ea" />
          <circle cx="263" cy="264" r="5" fill="#f4f1ea" />
          <path d="M255.500 280a3 3 0 1 0 6 0 3 3 0 1 0-6 0M262.500 280a3 3 0 1 0 6 0 3 3 0 1 0-6 0M258 286q4 3 7 0" strokeWidth="1" />
          <path d="M249 306c-10 0-15-7-16-15" stroke="#7a5a94" strokeWidth="6" />
          <circle cx="232.500" cy="289" r="3" fill="#f3d3b4" strokeWidth="1" />
        </g>
      </svg>
      <CatArt className="absolute bottom-[8%] left-[50%] h-[14%] w-[15%]" />
      <motion.div
        className="absolute bottom-[1%] left-[2%] w-[46%] mix-blend-multiply"
        initial={reduce ? false : { opacity: 0, scale: 1.8, rotate: -20 }}
        animate={{ opacity: 0.9, scale: 1, rotate: -8 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 24, delay: 1.7 }}
      >
        <svg viewBox="0 0 200 60" className="block w-full" aria-hidden>
          <g filter="url(#passport-ink)">
            <rect x="3" y="3" width="194" height="54" rx="5" fill="none" stroke={SERIAL_RED} strokeWidth="3.500" />
            <text
              x="100"
              y="38"
              fontSize="22"
              letterSpacing="1.200"
              textAnchor="middle"
              fill={SERIAL_RED}
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", fontWeight: 700 }}
            >
              SIDETRACKED
            </text>
          </g>
        </svg>
      </motion.div>
      <figcaption className="font-hand absolute inset-x-0 -bottom-9 text-center text-lg" style={{ color: OFFICER_BLUE }}>
        followed a cat to a random alley
      </figcaption>
    </motion.figure>
  );
}

/* ---------- 2. white paint ---------- */

/** A note in white paint: hard to see on the paper, bright under the UV light. */
export function WhitePaint({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span aria-hidden className={cn("font-hand pointer-events-none absolute z-20 block", className)}>
      <span
        className="transition-opacity duration-700 group-data-[uv=on]/passport:opacity-0"
        style={{ color: "rgba(255,255,255,0.6)" }}
      >
        {children}
      </span>
      <UvInk className="absolute inset-0" color="#ffffff">
        {children}
      </UvInk>
    </span>
  );
}

/** A squeezed-flat tube of white, with the last of it on the paper. */
export function EmptyTube({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 130 56"
      className={className}
      fill="none"
      stroke={OFFICER_BLUE}
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      role="img"
      aria-label="An empty tube of white paint"
    >
      <path d="M8 12h7v32H8Z" fill="#d8d4c8" />
      <path d="M15 13c24 10 44-2 68 5l9 5v11l-9 5c-22 7-44-5-68 4Z" fill="#efece2" />
      <path d="M92 24h9v9h-9M26 20l9 15M43 21l-8 14M58 19l6 17" />
      <path d="M104 29c5-6 9 2 13-2s8 1 6 5-12 5-16 2" fill="#fffefb" strokeWidth="1" />
      <text x="70" y="33" fontSize="10" textAnchor="middle" fill={OFFICER_BLUE} stroke="none" style={{ fontFamily: "var(--font-dm-mono), monospace" }}>
        WHITE
      </text>
    </svg>
  );
}

/* ---------- 3. a postcard for Eve ---------- */

/** A postcard tucked into the page. Pull it out to read who it's for. */
export function EvePostcard() {
  const [out, setOut] = useState(false);
  const reduce = !!useReducedMotion();
  return (
    <motion.button
      type="button"
      onClick={() => setOut((o) => !o)}
      aria-expanded={out}
      aria-label={
        out
          ? "A postcard from Amsterdam. It reads: Eve, wish you were here. Or shall I come to you? V. Tuck it back in."
          : "Something is tucked in here. Pull it out."
      }
      className="absolute bottom-0 left-0 z-[5] block w-[min(270px,88%)] text-left"
      initial={false}
      animate={out ? { y: "-6%", rotate: -3 } : { y: "calc(100% + 20px)", rotate: 1.5 }}
      whileHover={out || reduce ? undefined : { y: "calc(100% + 6px)" }}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 190, damping: 22 }}
    >
      <span className="flex aspect-[148/105] border border-black/10 bg-[#fdfaf2] p-3 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)]">
        <span className="flex w-1/2 flex-col justify-center border-r border-black/15 pr-2">
          <span className="font-hand text-[1.05rem] leading-[1.15] text-[#b3246b] sm:text-[1.15rem]">
            Eve,
            <br />
            wish you were here. Or shall I come to you?
            <br />
            <span className="block text-right">V x</span>
          </span>
        </span>
        <span className="relative w-1/2 pl-3">
          <svg viewBox="0 0 120 78" className="absolute top-0 right-0 w-[92%]" fill="none" aria-hidden>
            {/* the stamp: a very big pink dress */}
            <path d="M78 2h36v44H78Z" fill="#fff" stroke="#b3246b" strokeWidth="1.4" strokeDasharray="1.500 2.500" />
            <path d="M92 12c2 3 6 3 8 0l2 8c9 4 12 12 10 20H80c-2-8 1-16 10-20Z" fill="#f59ac0" />
            <path d="M84 34c4-4 7 2 11-2s8 2 13-1M87 27c4-3 6 1 9-1s6 1 9-1" stroke="#fff" strokeWidth="1.2" />
            {/* the postmark */}
            <g stroke={INK} opacity=".65">
              <circle cx="50" cy="26" r="21" strokeWidth="1.4" />
              <circle cx="50" cy="26" r="13" strokeWidth=".8" />
              <path d="M72 18q6-4 12 0t12 0M72 26q6-4 12 0t12 0M72 34q6-4 12 0t12 0" strokeWidth="1.2" />
              <text x="50" y="28.500" fontSize="6" textAnchor="middle" fill={INK} stroke="none" style={{ fontFamily: "var(--font-dm-mono), monospace" }}>
                A&rsquo;DAM
              </text>
            </g>
          </svg>
          <span className="font-hand absolute right-0 bottom-0 left-3 text-base leading-tight text-foreground">
            <span className="block border-b border-black/20">Eve</span>
            <span className="mt-1 block border-b border-black/20">you know where</span>
            <span className="mt-1 block border-b border-black/20">London</span>
          </span>
        </span>
      </span>
    </motion.button>
  );
}

/** A scrap of pink tulle caught on the Paris stamp. */
export function Tulle() {
  return (
    <svg viewBox="0 0 60 44" className="pointer-events-none absolute -top-3 -right-4 w-[40%]" aria-hidden>
      {/* gathered at one end, frilled at the other */}
      <path d="M6 38C12 20 26 6 40 3l3 5 5-3 2 6 6-1v7l4 3-5 4c-12 2-34 6-49 14Z" fill="#f59ac0" fillOpacity=".4" />
      <path d="M6 38C16 26 30 16 44 13l1 5 6 0 0 6 5 2-4 5c-14-2-32 2-46 7Z" fill="#f07fb0" fillOpacity=".4" />
      <path d="M6 38 38 8M6 38 47 14M6 38 51 23M6 38 48 30" stroke="#d9558f" strokeWidth=".6" opacity=".55" />
      <path d="M2 41l8-6M3 35l6 7" stroke="#d9558f" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- 4. nine-ball ---------- */

const BALL_COLOURS = ["#e8b21e", "#1f4e9c", "#c8322b", "#5b3a8c", "#e0702a", "#1f7a4d", "#7c2230", "#1c1b1a", "#e8b21e"];

function BallArt({ n }: { n: number }) {
  const colour = BALL_COLOURS[n - 1];
  const stripe = n === 9;
  return (
    <svg viewBox="0 0 24 24" className="block h-full w-full" aria-hidden>
      <circle cx="12" cy="12" r="11" fill={stripe ? "#f7f2e6" : colour} />
      {stripe && <path d="M2.300 7a11 11 0 0 1 19.400 0v10a11 11 0 0 1-19.400 0Z" fill={colour} />}
      <circle cx="12" cy="12" r="5.600" fill="#f7f2e6" />
      <text x="12" y="15.200" fontSize="9" fontWeight="700" textAnchor="middle" fill="#1f1d1a" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
        {n}
      </text>
      <circle cx="12" cy="12" r="11" fill="none" stroke="#000" strokeOpacity=".25" strokeWidth=".8" />
    </svg>
  );
}

/** Ball n, hidden on page n. They have to go down in order, like in a real rack. */
export function Ball({ n, className }: { n: number; className?: string }) {
  const { potted, pot } = useEggs();
  const reduce = !!useReducedMotion();
  const [miss, setMiss] = useState(0);
  const gone = n <= potted;

  return (
    <AnimatePresence>
      {!gone && (
        <motion.button
          type="button"
          aria-label={`Pool ball ${n}`}
          onClick={() => {
            if (!pot(n)) setMiss((m) => m + 1);
          }}
          // Small to look at, but with a finger-sized area around it.
          className={cn("absolute z-[4] h-10 w-10 p-[11px]", className)}
          exit={reduce ? { opacity: 0 } : { scale: 0, rotate: 260, y: 14 }}
          transition={{ duration: 0.45 }}
        >
          <motion.span
            key={miss}
            className="block h-full w-full"
            animate={miss && !reduce ? { x: [0, -4, 4, -3, 0] } : undefined}
            transition={{ duration: 0.35 }}
          >
            <BallArt n={n} />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/** Drops out of the passport once all nine balls are down. */
export function CompetitorPass() {
  const { potted, rerack } = useEggs();
  const reduce = !!useReducedMotion();
  const open = potted === BALLS;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") rerack();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      before?.focus?.();
    };
  }, [open, rerack]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/55 px-6 pb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={rerack}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bucs-pass-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[290px]"
            style={{ transformOrigin: "50% 0" }}
            initial={reduce ? { opacity: 0 } : { y: -520, rotate: 10 }}
            animate={reduce ? { opacity: 1 } : { y: 0, rotate: [10, -6, 3, 0] }}
            exit={reduce ? { opacity: 0 } : { y: -560 }}
            transition={{ duration: reduce ? 0.2 : 1.1, ease: "easeOut" }}
          >
            {/* the lanyard */}
            <svg viewBox="0 0 290 130" className="block w-full" aria-hidden>
              <path d="M108 0 140 112M182 0 150 112" stroke="#1f7a4d" strokeWidth="13" />
              <rect x="132" y="104" width="26" height="24" rx="4" fill="#a7a298" />
            </svg>
            <div className="-mt-1 overflow-hidden rounded-xl bg-[#fbf7ec] text-center shadow-2xl">
              <div className="bg-[#1f7a4d] px-5 py-4 text-[#fbf7ec]">
                <p className="text-3xl font-bold tracking-wide">BUCS</p>
                <p className="text-sm">British universities championships</p>
              </div>
              <div className="px-5 py-6">
                <span aria-hidden className="mx-auto block h-16 w-16">
                  <BallArt n={9} />
                </span>
                <h2 id="bucs-pass-title" className="font-script mt-3 text-5xl text-foreground">
                  Jessica
                </h2>
                <p className="mt-2 text-lg font-medium text-foreground">Competitor, pool</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  I went to play in BUCS, and I&rsquo;ve been to watch the UK Open too:{" "}
                  <Link href="/city/london" className="text-accent-deep underline underline-offset-4">
                    see my night there
                  </Link>
                  .
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={rerack}
                  className="mt-5 min-h-11 rounded-full border border-accent px-6 text-sm text-foreground transition-colors hover:bg-accent/10"
                >
                  Rack them again
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- 5. the middle of the middle ---------- */

/**
 * A sun with fifteen rays on page 6, the middle of the eleven. It needs the UV light,
 * except on one day of the year, when it comes out by itself.
 */
export function MiddleSun() {
  const reduce = !!useReducedMotion();
  const [today, setToday] = useState(false);
  useEffect(() => {
    const now = new Date();
    setToday(now.getMonth() === 5 && now.getDate() === 15);
  }, []);

  const sun = (
    <motion.svg
      viewBox="-60 -60 120 120"
      className="block w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
    >
      <circle r="21" fill="currentColor" fillOpacity=".25" />
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} d={`M0 -${29} V-${i % 2 ? 41 : 49}`} transform={`rotate(${i * 24})`} />
      ))}
    </motion.svg>
  );

  const place = "absolute top-1/2 left-1/2 w-[34%] -translate-x-1/2 -translate-y-1/2";
  if (today) {
    return (
      <span aria-hidden className={cn("pointer-events-none z-20", place)} style={{ color: "#e3a21a" }}>
        {sun}
      </span>
    );
  }
  return (
    <UvInk className={place} color="#ffd34d">
      {sun}
    </UvInk>
  );
}
