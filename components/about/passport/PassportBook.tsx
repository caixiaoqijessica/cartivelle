"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "framer-motion";
import { useLenis } from "lenis/react";
import type { ContactLink } from "@/components/about/PostcardChecklist";
import { cn } from "@/lib/utils";
import { CompetitorPass, EasterEggs, EggStatus } from "./EasterEggs";
import { InkDefs } from "./PassportParts";
import { BoardingPassTab, DataPage, InsideCoverPage, PassportCover } from "./PassportFront";
import { BearerNotePage, ContactPage, CustomsPage, ObservationsPage } from "./PassportInner";
import { STAMPS_PER_PAGE, VisaPage } from "./VisaStamps";
import { COVER, PAGE, type PassportEntry } from "./passport-data";

const FLIP_EASE: [number, number, number, number] = [0.645, 0.045, 0.355, 1];
const FLIP_DURATION = 0.9;
/** Gap between leaves when several turn at once (jumping to a section). */
const STAGGER = 0.12;

/** The open booklet, in px before it is scaled to fit the window. */
const BOOK_W = 980;
const BOOK_H = 740;
const STAGE_TOP = 64; // room for the boarding pass poking out of the top
const STAGE_BOTTOM = 14; // the cover overhangs the pages a little
const SITE_HEADER = 68;
const CONTROLS_H = 92;

function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Every page after the cover, in reading order. Even indexes are left-hand pages. */
type PageDef =
  | { kind: "inside"; label: string }
  | { kind: "data"; label: string }
  | { kind: "bearer"; label: string }
  | { kind: "observations"; label: string }
  | { kind: "visa"; label: string; n: number; entries: PassportEntry[] }
  | { kind: "customs"; label: string }
  | { kind: "contact"; label: string };

type RenderPage = (
  index: number,
  opts: {
    active: boolean;
    delay: number;
    className?: string;
    onClose?: () => void;
  }
) => React.ReactNode;

type Tab = { label: string; target: number };

/**
 * The About page as a (thoroughly unofficial) passport that you leaf through
 * in place. On wide screens it lies closed on the desk, swings open onto the
 * photo page and turns one leaf at a time; on phones it shows one page at a
 * time. Inside: a note from the bearer, the Observations page, visa pages
 * stamped with every city, the shop as a customs declaration and an emergency
 * contact page. A UV light shows the hidden ink on every page.
 */
export function PassportBook({
  entries,
  portrait,
  email,
  links,
}: {
  entries: PassportEntry[];
  portrait?: string;
  email: ContactLink;
  links: ContactLink[];
}) {
  const [uv, setUv] = useState(false);
  const torch = useHasMouse();
  const rootRef = useRef<HTMLDivElement>(null);
  // Dated stamps in the order they were visited, then the ones still waiting for a date.
  const stamps = [...entries].sort((a, b) =>
    (a.visited ?? "9999").localeCompare(b.visited ?? "9999"),
  );
  const firstVisit = stamps[0]?.visited ?? "2026-05-22";
  const countryCount = new Set(stamps.map((s) => s.country)).size;

  // Visa pages come in pairs, so the customs page still lands on the left.
  const visaPages = chunk(stamps, STAMPS_PER_PAGE);
  while (visaPages.length < 2 || visaPages.length % 2) visaPages.push([]);
  const visaCount = visaPages.length;
  const lastFilled = visaPages.reduce((last, list, n) => (list.length ? n : last), -1);

  const pages: PageDef[] = [
    { kind: "inside", label: "Inside cover" },
    { kind: "data", label: "Photo page" },
    { kind: "bearer", label: "A note from the bearer" },
    { kind: "observations", label: "Observations" },
    ...visaPages.map((list, n) => ({
      kind: "visa" as const,
      label: `Visas, page ${n + 1}`,
      n,
      entries: list,
    })),
    { kind: "customs", label: "Customs declaration" },
    { kind: "contact", label: "Emergency contact" },
  ];

  const renderPage: RenderPage = (index, { active, delay, className, onClose }) => {
    const def = pages[index];
    switch (def.kind) {
      case "inside":
        return <InsideCoverPage className={className} onClose={onClose} />;
      case "data":
        return (
          <DataPage
            portrait={portrait}
            firstVisit={firstVisit}
            cityCount={stamps.length}
            countryCount={countryCount}
            className={className}
          />
        );
      case "bearer":
        return <BearerNotePage className={className} />;
      case "observations":
        return <ObservationsPage className={className} />;
      case "visa":
        return (
          <VisaPage
            side={index % 2 ? "right" : "left"}
            page={4 + def.n}
            entries={def.entries}
            noteIndex={def.n}
            active={active}
            enterDelay={delay}
            routeStart={def.n === 0}
            routeEnd={def.n === lastFilled}
            className={className}
          />
        );
      case "customs":
        return <CustomsPage page={4 + visaCount} etsy={links.find((l) => l.label === "Etsy")} className={className} />;
      case "contact":
        return <ContactPage page={5 + visaCount} email={email} links={links} className={className} />;
    }
  };

  // Where each section starts, as an index into `pages`.
  const at = {
    data: 1,
    bearer: 2,
    visas: 4,
    customs: 4 + visaCount,
    contact: 5 + visaCount,
  };
  const spreadOf = (page: number) => Math.floor(page / 2) + 1;

  return (
    <EasterEggs>
      <div
        ref={rootRef}
        data-uv={uv ? "on" : "off"}
        data-torch={uv && torch ? "on" : "off"}
        className="group/passport relative"
      >
        <InkDefs />

        <div className="mx-auto mb-8 flex max-w-[980px] flex-wrap items-end justify-between gap-4 md:mb-4">
          <div>
            <p className="label-mono text-accent-deep">Passport control &middot; please have your documents ready</p>
            <h1 className="heading-display mt-2 text-4xl text-foreground md:text-5xl">About the bearer</h1>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <UvButton on={uv} onToggle={() => setUv((v) => !v)} />
            <p
              aria-hidden
              className={cn(
                "font-hand pr-3 text-base text-[#7a4dff] transition-opacity duration-500",
                uv && torch ? "opacity-100" : "opacity-0"
              )}
            >
              now shine it over the pages &darr;
            </p>
          </div>
        </div>

        <DesktopBook
          pages={pages}
          renderPage={renderPage}
          tabs={[
            { label: "Cover", target: 0 },
            { label: "Photo page", target: spreadOf(at.data) },
            { label: "Bearer’s note", target: spreadOf(at.bearer) },
            { label: `Visas · ${stamps.length}`, target: spreadOf(at.visas) },
            { label: "Customs & contact", target: spreadOf(at.customs) },
          ]}
        />

        <PhoneBook
          pages={pages}
          renderPage={renderPage}
          tabs={[
            { label: "Cover", target: 0 },
            { label: "Photo page", target: at.data + 1 },
            { label: "Note", target: at.bearer + 1 },
            { label: "Visas", target: at.visas + 1 },
            { label: "Customs", target: at.customs + 1 },
            { label: "Contact", target: at.contact + 1 },
          ]}
        />

        <EggStatus />
        <CompetitorPass />

        <UvTorch on={uv && torch} rootRef={rootRef} />
      </div>
    </EasterEggs>
  );
}

/* ---------- tablets and up: a booklet with turning leaves ---------- */

/**
 * The open booklet. Every leaf is hinged on the spine and has a page on each
 * side: the front shows on the right, the back on the left once it has been
 * turned. Leaf 0 is the cover (inside cover on its back); the last right-hand
 * page lies flat underneath everything.
 *
 * `spread` counts the turned leaves: 0 is closed, 1 shows the inside cover and
 * the photo page, and the last one shows customs and contact.
 */
function DesktopBook({ pages, renderPage, tabs }: { pages: PageDef[]; renderPage: RenderPage; tabs: Tab[] }) {
  const reduce = !!useReducedMotion();
  const leafCount = pages.length / 2;
  const last = leafCount; // the spread with every leaf turned
  const [{ spread, from }, setView] = useState({ spread: 0, from: 0 });
  const [peek, setPeek] = useState(false);
  const touched = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const arrived = useInView(ref, { once: true, amount: 0.35 });
  const inView = useInView(ref, { amount: 0.3 });
  const scale = useFitScale(ref);
  const lenis = useLenis();

  const go = useCallback(
    (to: number | ((current: number) => number)) => {
      touched.current = true;
      setView((v) => {
        const next = clamp(typeof to === "function" ? to(v.spread) : to, 0, last);
        return next === v.spread ? v : { spread: next, from: v.spread };
      });
      // Bring the whole booklet and its controls on screen if part of it is cut off.
      const stage = stageRef.current;
      const controls = controlsRef.current;
      if (!stage || !controls) return;
      const top = stage.getBoundingClientRect().top + STAGE_TOP * scale;
      if (top >= SITE_HEADER && controls.getBoundingClientRect().bottom <= window.innerHeight) return;
      const offset = STAGE_TOP * scale - SITE_HEADER - 12;
      if (lenis) lenis.scrollTo(stage, { offset });
      else
        window.scrollTo({
          top: window.scrollY + stage.getBoundingClientRect().top + offset,
          behavior: "smooth",
        });
    },
    [last, scale, lenis]
  );
  const step = useCallback((d: number) => go((s) => s + d), [go]);

  // Open by itself shortly after it comes into view, unless the visitor got there first.
  useEffect(() => {
    if (!arrived || touched.current) return;
    const t = setTimeout(() => setView((v) => (v.spread === 0 ? { spread: 1, from: 0 } : v)), reduce ? 0 : 1100);
    return () => clearTimeout(t);
  }, [arrived, reduce]);

  useArrowKeys(inView, step);

  // When jumping several pages, the leaves follow one another.
  const jump = Math.abs(spread - from);
  const delayFor = (i: number) => {
    if (reduce) return 0;
    if (spread > from && i >= from && i < spread) return (i - from) * STAGGER;
    if (spread < from && i >= spread && i < from) return (from - 1 - i) * STAGGER;
    return 0;
  };
  // Stamps wait for the page they are on to come to rest.
  const settle = reduce ? 0 : (jump - 1) * STAGGER;
  const pageOpts = (index: number, visible: boolean) => ({
    active: visible,
    delay: settle + (index % 2 ? FLIP_DURATION * 0.35 : FLIP_DURATION * 0.85),
    className: "h-full",
  });

  const leftPages = spread > 1 ? spread - 1 : 0; // turned page leaves
  const rightPages = leafCount - Math.max(spread, 1); // pages still to come under the top one
  const showing =
    spread === 0 ? "Passport closed" : `${pages[spread * 2 - 2].label} and ${pages[spread * 2 - 1].label}`;
  const tabIndex = tabs.reduce((best, t, i) => (t.target <= spread ? i : best), 0);

  return (
    <div ref={ref} className="relative mx-auto hidden max-w-[980px] md:block">
      <p className="sr-only" aria-live="polite">
        {showing}
      </p>

      {/* always laid out at full size, then scaled to fit the width and height of the window */}
      <div ref={stageRef} className="relative" style={{ height: (STAGE_TOP + BOOK_H + STAGE_BOTTOM) * scale }}>
        <div
          className="absolute top-0 left-1/2"
          style={{
            width: BOOK_W,
            paddingTop: STAGE_TOP,
            transform: `translateX(-50%) scale(${scale})`,
            transformOrigin: "50% 0",
          }}
        >
          <motion.div
            className="relative"
            style={{ height: BOOK_H, perspective: 2400 }}
            initial={false}
            animate={{ x: spread === 0 ? "-25%" : "0%" }}
            // When closing from deep inside, slide back to the middle as the cover itself swings shut.
            transition={
              reduce ? { duration: 0 } : { duration: FLIP_DURATION, ease: FLIP_EASE, delay: delayFor(0) }
            }
          >
            {/* the back cover, round the edge of the right-hand pages */}
            <div
              aria-hidden
              className="absolute inset-y-[-10px] right-[-10px] left-1/2 rounded-r-[16px] shadow-[0_28px_50px_-26px_rgba(0,0,0,0.7)]"
              style={{ backgroundColor: COVER }}
            />
            <BoardingPassTab className="absolute -top-[4.25rem] right-14" />
            <PageEdges side="right" count={rightPages} />
            <PageEdges side="left" count={leftPages - 1} />

            {/* the last page, which never turns */}
            <div className="absolute inset-y-0 right-0 z-[1] w-1/2" inert={spread !== last}>
              {renderPage(pages.length - 1, pageOpts(pages.length - 1, spread === last))}
            </div>

            {Array.from({ length: leafCount }, (_, i) => {
              const frontVisible = spread === i;
              const backVisible = spread === i + 1;
              return (
                <Leaf
                  key={i}
                  index={i}
                  count={leafCount}
                  turned={i < spread}
                  peek={i === 0 && spread === 0 && peek}
                  delay={delayFor(i)}
                  reduce={reduce}
                  cover={i === 0}
                  frontVisible={frontVisible}
                  backVisible={backVisible}
                  front={
                    i === 0 ? (
                      <button
                        type="button"
                        aria-label="Open the passport"
                        onClick={() => go(1)}
                        onPointerEnter={() => setPeek(true)}
                        onPointerLeave={() => setPeek(false)}
                        className="group absolute inset-0 block cursor-pointer rounded-[6px_16px_16px_6px] text-left"
                      >
                        <PassportCover />
                      </button>
                    ) : (
                      renderPage(i * 2 - 1, pageOpts(i * 2 - 1, frontVisible))
                    )
                  }
                  back={
                    i === 0 ? (
                      <div
                        className="absolute inset-0 rounded-l-[16px] py-[10px] pl-[10px]"
                        style={{ backgroundColor: COVER }}
                      >
                        {renderPage(0, {
                          ...pageOpts(0, backVisible),
                          onClose: () => go(0),
                        })}
                      </div>
                    ) : (
                      renderPage(i * 2, pageOpts(i * 2, backVisible))
                    )
                  }
                />
              );
            })}

            {/* stitching down the middle */}
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-y-4 left-1/2 z-[90] border-l border-dashed border-black/15 transition-opacity duration-500",
                spread === 0 ? "opacity-0" : "opacity-100"
              )}
            />

            {spread > 0 && (
              <PageCorner
                side="left"
                label={spread === 1 ? "Close the passport" : "Previous page"}
                onClick={() => step(-1)}
              />
            )}
            {spread > 0 && spread < last && <PageCorner side="right" label="Next page" onClick={() => step(1)} />}
          </motion.div>
        </div>
      </div>

      <div ref={controlsRef} className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <FlipButton direction={-1} disabled={spread === 0} onClick={() => step(-1)}>
          {spread === 1 ? "Close" : "Previous"}
        </FlipButton>
        <SectionTabs
          tabs={tabs}
          current={tabIndex}
          onPick={(t) => go(t.target)}
          className="order-last w-full lg:order-none lg:w-auto"
        />
        <FlipButton direction={1} disabled={spread === last} onClick={() => step(1)}>
          {spread === 0 ? "Open" : "Next"}
        </FlipButton>
      </div>
      <p className="font-hand mt-4 text-center text-base text-muted">
        {spread === 0
          ? "click the cover to open"
          : "you can also turn the pages by their corners, or with the ← → keys"}
      </p>
    </div>
  );
}

/**
 * How much to shrink the booklet: enough to fit the width it has, and (down to
 * 78%) to fit the open booklet and its controls in the height of the window.
 */
function useFitScale(ref: React.RefObject<HTMLElement | null>) {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const width = el.clientWidth;
      if (!width) return; // hidden on phones
      const byWidth = width / (BOOK_W + 24);
      const byHeight = (window.innerHeight - SITE_HEADER - CONTROLS_H - 16) / (BOOK_H + STAGE_BOTTOM + 10);
      setScale(Math.min(1, byWidth, Math.max(byHeight, 0.78)));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [ref]);
  return scale;
}

/** One leaf of the booklet, turning on the spine with a shadow passing over it. */
function Leaf({
  index,
  count,
  turned,
  peek,
  delay,
  reduce,
  cover,
  frontVisible,
  backVisible,
  front,
  back,
}: {
  index: number;
  count: number;
  turned: boolean;
  peek: boolean;
  delay: number;
  reduce: boolean;
  cover: boolean;
  frontVisible: boolean;
  backVisible: boolean;
  front: React.ReactNode;
  back: React.ReactNode;
}) {
  const rotateY = useMotionValue(turned ? -180 : 0);

  useEffect(() => {
    const target = turned ? -180 : peek ? -14 : 0;
    // Lifting the corner of the cover is springy; turning a page is one smooth sweep.
    const nudge = !turned && rotateY.get() > -20;
    const controls = animate(
      rotateY,
      target,
      reduce
        ? { duration: 0 }
        : nudge
          ? { type: "spring", stiffness: 170, damping: 18 }
          : { duration: FLIP_DURATION, ease: FLIP_EASE, delay }
    );
    return () => controls.stop();
  }, [turned, peek, delay, reduce, rotateY]);

  // Unturned leaves stack with the lowest on top; turned ones the other way round.
  // The leaf in the air is always above the pile on its side.
  const zIndex = useTransform(rotateY, (v) => (v > -90 ? 50 + (count - index) * 2 : 50 + index * 2));
  const frontShade = useTransform(rotateY, [0, -90], [0, 0.42]);
  const backShade = useTransform(rotateY, [-90, -180], [0.42, 0]);

  const face = "absolute inset-0";
  const hideBack = {
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
  } as const;
  return (
    <motion.div
      className={cn("absolute left-1/2", cover ? "inset-y-[-10px] w-[calc(50%+10px)]" : "inset-y-0 w-1/2")}
      style={{
        rotateY,
        zIndex,
        transformOrigin: "0% 50%",
        transformStyle: "preserve-3d",
      }}
    >
      <div className={face} style={hideBack} inert={!frontVisible}>
        {front}
        <motion.span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 bg-[#140d05]",
            cover ? "rounded-[6px_16px_16px_6px]" : "rounded-r-[10px]"
          )}
          style={{ opacity: frontShade }}
        />
      </div>
      <div className={face} style={{ ...hideBack, transform: "rotateY(180deg)" }} inert={!backVisible}>
        {back}
        <motion.span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 bg-[#140d05]",
            cover ? "rounded-l-[16px]" : "rounded-l-[10px]"
          )}
          style={{ opacity: backShade }}
        />
      </div>
    </motion.div>
  );
}

/** The edges of the pages under the open one, a thin stripe per page. */
function PageEdges({ side, count }: { side: "left" | "right"; count: number }) {
  if (count <= 0) return null;
  const sign = side === "right" ? 1 : -1;
  const layers = Array.from({ length: Math.min(count, 5) }, (_, i) => {
    const x = sign * (i + 1) * 1.4;
    return `${x.toFixed(1)}px ${(i * 0.5 + 0.8).toFixed(1)}px 0 ${i % 2 ? "#ddd1b6" : "#efe6d1"}`;
  });
  // Fade in once the page being turned has landed on top of them.
  return (
    <motion.div
      aria-hidden
      className={cn(
        "absolute inset-y-0 w-1/2",
        side === "right" ? "left-1/2 z-0 rounded-r-[10px]" : "left-0 z-[51] rounded-l-[10px]"
      )}
      style={{ backgroundColor: PAGE, boxShadow: layers.join(", ") }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: FLIP_DURATION, duration: 0.15 }}
    />
  );
}

/** A dog-eared corner to grab: bottom right turns forward, bottom left turns back. */
function PageCorner({ side, label, onClick }: { side: "left" | "right"; label: string; onClick: () => void }) {
  const right = side === "right";
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "group/corner absolute bottom-0 z-[95] h-14 w-14 transition-opacity duration-700 group-data-[uv=on]/passport:opacity-40",
        right ? "right-0" : "left-0"
      )}
    >
      <motion.span
        aria-hidden
        className={cn(
          "absolute bottom-0 block h-8 w-8 transition-[width,height] duration-300 ease-out group-hover/corner:h-12 group-hover/corner:w-12 group-focus-visible/corner:h-12 group-focus-visible/corner:w-12",
          right ? "right-0 rounded-br-[10px]" : "left-0 rounded-bl-[10px]"
        )}
        style={{
          background: `linear-gradient(to ${right ? "top left" : "top right"}, ${COVER} 0 50%, #e7dcc3 50%, ${PAGE} 100%)`,
          filter: `drop-shadow(${right ? -2 : 2}px -2px 3px rgba(40,25,10,0.18))`,
          originX: right ? 1 : 0,
          originY: 1,
        }}
        animate={right ? { scale: [1, 1.35, 1, 1.25, 1] } : undefined}
        transition={{ duration: 1.4, delay: 1.6, ease: "easeInOut" }}
      />
    </button>
  );
}

/* ---------- phones: one page at a time ---------- */

const PAGE_TURN: Variants = {
  enter: (dir: number) => (dir > 0 ? { rotateY: 0, zIndex: 0 } : { rotateY: -92, zIndex: 2 }),
  center: {
    rotateY: 0,
    zIndex: 1,
    transition: {
      rotateY: { duration: 0.7, ease: FLIP_EASE },
      zIndex: { duration: 0 },
    },
  },
  exit: (dir: number) =>
    dir > 0
      ? {
          rotateY: -92,
          zIndex: 2,
          transition: {
            rotateY: { duration: 0.7, ease: FLIP_EASE },
            zIndex: { duration: 0 },
          },
        }
      : {
          opacity: 0,
          zIndex: 0,
          transition: {
            opacity: { duration: 0.01, delay: 0.7 },
            zIndex: { duration: 0 },
          },
        },
};

/**
 * On phones the passport shows one page at a time: the page turns away to the
 * left to reveal the next one. Swipe, or use the arrows.
 */
function PhoneBook({ pages, renderPage, tabs }: { pages: PageDef[]; renderPage: RenderPage; tabs: Tab[] }) {
  const reduce = !!useReducedMotion();
  const total = pages.length + 1; // the cover comes first
  const [{ index, dir }, setView] = useState({ index: 0, dir: 1 });
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const lenis = useLenis();

  const go = useCallback(
    (to: number | ((current: number) => number)) => {
      setView((v) => {
        const next = clamp(typeof to === "function" ? to(v.index) : to, 0, total - 1);
        return next === v.index ? v : { index: next, dir: next > v.index ? 1 : -1 };
      });
      // Back to the top of the page if the visitor had scrolled down a long one.
      const el = ref.current;
      if (el && el.getBoundingClientRect().top < 0) {
        if (lenis) lenis.scrollTo(el, { offset: -88 });
        else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }
    },
    [total, lenis, reduce]
  );
  const step = useCallback((d: number) => go((i) => i + d), [go]);

  useArrowKeys(inView, step);

  const tabIndex = tabs.reduce((best, t, i) => (t.target <= index ? i : best), 0);
  const label = index === 0 ? "Cover" : pages[index - 1].label;

  return (
    <div ref={ref} className="scroll-mt-24 md:hidden">
      <p className="sr-only" aria-live="polite">
        {`Page ${index + 1} of ${total}: ${label}`}
      </p>

      <motion.div
        className="relative grid"
        style={{ perspective: 1600, touchAction: "pan-y" }}
        onPanEnd={(_, info) => {
          const { x, y } = info.offset;
          if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 1.2) step(x < 0 ? 1 : -1);
        }}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            variants={reduce ? undefined : PAGE_TURN}
            initial="enter"
            animate="center"
            exit="exit"
            className="[grid-area:1/1]"
            style={{
              transformOrigin: "0% 50%",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            {index === 0 ? (
              <div className="mx-auto aspect-[88/125] w-full max-w-[340px]">
                <button
                  type="button"
                  aria-label="Open the passport"
                  onClick={() => step(1)}
                  className="group block h-full w-full text-left"
                >
                  <PassportCover />
                </button>
              </div>
            ) : (
              renderPage(index - 1, {
                active: true,
                delay: reduce ? 0 : 0.45,
                onClose: () => go(0),
              })
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <FlipButton direction={-1} disabled={index === 0} onClick={() => step(-1)} compact>
          Back
        </FlipButton>
        <p className="font-mono text-xs tracking-[0.14em] text-muted" aria-hidden>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
        <FlipButton direction={1} disabled={index === total - 1} onClick={() => step(1)} compact>
          {index === 0 ? "Open" : "Next"}
        </FlipButton>
      </div>
      <div className="-mx-6 mt-4 overflow-x-auto px-6 pb-1 [scrollbar-width:none]">
        <SectionTabs tabs={tabs} current={tabIndex} onPick={(t) => go(t.target)} className="w-max flex-nowrap" />
      </div>
      <p className="font-hand mt-3 text-center text-base text-muted">or swipe the page</p>
    </div>
  );
}

/* ---------- controls ---------- */

/** ← and → turn the pages while the passport is on screen (not while typing). */
function useArrowKeys(enabled: boolean, onStep: (d: number) => void) {
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onStep(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onStep(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled, onStep]);
}

function FlipButton({
  direction,
  disabled,
  onClick,
  compact = false,
  children,
}: {
  direction: 1 | -1;
  disabled: boolean;
  onClick: () => void;
  compact?: boolean;
  children: React.ReactNode;
}) {
  const arrow = (
    <svg
      viewBox="0 0 28 14"
      className={cn("h-3.5 w-7 shrink-0", direction < 0 && "-scale-x-100")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 7.5 C 9 5.5, 16 8.5, 25 7" />
      <path d="M20 2.5 L25.5 7 L20 11.5" />
    </svg>
  );
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "font-hand inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/15 bg-note text-foreground shadow-sm transition-all enabled:hover:-translate-y-0.5 enabled:hover:border-accent/50 enabled:hover:text-accent-deep disabled:opacity-35",
        compact ? "px-3.5 py-1.5 text-base" : "px-5 py-2 text-lg"
      )}
    >
      {direction < 0 && arrow}
      {children}
      {direction > 0 && arrow}
    </button>
  );
}

/** Tabs like the coloured index stickers people put in their passports. */
function SectionTabs({
  tabs,
  current,
  onPick,
  className,
}: {
  tabs: Tab[];
  current: number;
  onPick: (tab: Tab) => void;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  // On phones the row scrolls sideways: keep the current tab in sight.
  useEffect(() => {
    const nav = ref.current;
    const row = nav?.parentElement;
    const tab = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    const r = row.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    row.scrollBy({ left: t.left - r.left - (r.width - t.width) / 2, behavior: "smooth" });
  }, [current]);

  return (
    <nav ref={ref} aria-label="Passport sections" className={cn("flex flex-wrap justify-center gap-1.5", className)}>
      {tabs.map((tab, i) => (
        <button
          key={tab.label}
          type="button"
          aria-current={i === current ? "page" : undefined}
          onClick={() => onPick(tab)}
          className={cn(
            "rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] whitespace-nowrap uppercase transition-colors",
            i === current
              ? "border-transparent text-[#f3d98b]"
              : "border-ink/15 bg-note/70 text-muted hover:border-accent/40 hover:text-foreground"
          )}
          style={i === current ? { backgroundColor: COVER } : undefined}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

/** The switch for the UV light. */
function UvButton({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onToggle}
      className={cn(
        "font-hand inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-lg shadow-sm transition-all hover:-translate-y-0.5",
        on ? "border-[#7a4dff]/50 bg-[#24164d] text-[#d9c8ff]" : "border-ink/15 bg-note text-foreground"
      )}
    >
      <svg
        viewBox="0 0 32 20"
        className="h-5 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M2 6 H16 L22 2 V18 L16 14 H2 Z" />
        <path d="M5 10 H12" strokeLinecap="round" />
        {on && <path d="M25 5 L30 3 M25.5 10 H31 M25 15 L30 17" strokeLinecap="round" stroke="#b98cff" />}
      </svg>
      {on ? "Switch off the UV light" : "Check for hidden ink"}
    </button>
  );
}

/** True on devices with a mouse or trackpad, where the UV light works as a torch. */
function useHasMouse() {
  const [mouse, setMouse] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setMouse(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return mouse;
}

/** Radius of the torch beam on screen, in px. */
const BEAM = 150;

/**
 * The UV torch: a violet glow that follows the pointer, and the beam that the
 * hidden ink shows through. Each inked element gets the pointer position in
 * its own pixels (the booklet is scaled and its pages turn), every frame, so
 * the ink stays lit while pages flip under a still pointer.
 */
function UvTorch({ on, rootRef }: { on: boolean; rootRef: React.RefObject<HTMLDivElement | null> }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!on) return;
    let x = -9999;
    let y = -9999;
    let frame = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const tick = () => {
      ref.current?.style.setProperty("transform", `translate(${x - 160}px, ${y - 160}px)`);
      const inks = rootRef.current?.querySelectorAll<HTMLElement>("[data-uv-ink]") ?? [];
      // Read every box first, then write, so the browser lays out once.
      const boxes = Array.from(inks, (el) => ({ el, box: el.getBoundingClientRect(), w: el.offsetWidth, h: el.offsetHeight }));
      for (const { el, box, w, h } of boxes) {
        if (!w || !h || !box.width) continue;
        const sx = box.width / w;
        const sy = box.height / h;
        el.style.setProperty("--uvx", `${((x - box.left) / sx).toFixed(1)}px`);
        el.style.setProperty("--uvy", `${((y - box.top) / sy).toFixed(1)}px`);
        el.style.setProperty("--uvr", `${(BEAM / sx).toFixed(1)}px`);
      }
      frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [on, rootRef]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-30 h-80 w-80 rounded-full mix-blend-screen transition-opacity duration-500",
        on ? "opacity-100" : "opacity-0"
      )}
      style={{
        background: "radial-gradient(circle, rgba(170,120,255,0.42) 0%, rgba(120,70,255,0.16) 45%, transparent 70%)",
        transform: "translate(-400px, -400px)",
      }}
    />
  );
}
