"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Postmark } from "@/components/ui/Postmark";
import { Stamp, StampIcon } from "@/components/ui/StampIcons";
import { PaperCard } from "@/components/ui/PaperCard";
import { settleSpring } from "@/lib/motion";
import { PostcardScene } from "@/components/about/PostcardScene";

/** What the visitor ticks off. Each tick paints one more layer of the picture. */
const ITEMS = ["Painting your city", "Postcard swaps", "Travel & art collabs"];

export interface ContactLink {
  label: string;
  href: string;
  handle: string;
}

/**
 * A postcard with a little checklist on the writing side and a picture frame
 * on the other. Every tick crosses the line out and paints a layer of the
 * picture; with all three ticked the postcard tilts, gets postmarked, and a
 * handwritten note slides out from behind it.
 */
export function PostcardChecklist({
  chatHref,
  links,
}: {
  /** Where "let's chat!" goes (an email or messaging link). */
  chatHref: string;
  /** Other places to find you, shown under the button. */
  links: ContactLink[];
}) {
  const reduce = !!useReducedMotion();
  const [ticked, setTicked] = useState<boolean[]>(() => ITEMS.map(() => false));
  const count = ticked.filter(Boolean).length;
  const done = count === ITEMS.length;

  const toggle = (index: number) =>
    setTicked((prev) => prev.map((value, i) => (i === index ? !value : value)));

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative">
        {/* The note tucked behind the postcard, sliding out once all three are ticked. */}
        <motion.div
          aria-hidden={!done}
          className="absolute inset-x-0 bottom-0 z-0 mx-auto w-[min(88%,420px)]"
          initial={false}
          animate={done ? { y: "84%", rotate: 3 } : { y: "-12%", rotate: 0 }}
          transition={reduce ? { duration: 0 } : { ...settleSpring, delay: done ? 0.35 : 0 }}
        >
          <PaperCard tone="kraft" className="w-full">
            <div className="flex items-start gap-4 pt-3">
              <span className="mt-1 h-10 w-10 shrink-0 -rotate-12 text-accent-deep">
                <StampIcon name="plane" />
              </span>
              <div>
                <p className="font-hand text-2xl leading-tight text-foreground">
                  Lovely, sounds like we&rsquo;d get on!
                </p>
                <p className="font-hand mt-1 text-lg text-muted">
                  Say hello and tell me about your city.
                </p>
                <p className="font-script mt-2 text-right text-3xl text-accent-deep">
                  Jessica
                </p>
              </div>
            </div>
          </PaperCard>
        </motion.div>

        <motion.article
          className="paper-shadow relative z-10"
          initial={false}
          animate={{ rotate: done && !reduce ? -2 : 0 }}
          transition={settleSpring}
        >
          <div className="paper-grain grid gap-8 rounded-lg bg-note p-6 md:grid-cols-[1.05fr_1fr] md:gap-10 md:p-9">
            <div className="order-2 flex flex-col md:order-1">
              <header className="border-y border-accent/70 py-3">
                <h3 className="heading-display text-4xl leading-none text-accent-deep md:text-[2.6rem]">
                  What I&rsquo;m up for
                </h3>
              </header>
              <ul className="mt-2">
                {ITEMS.map((label, i) => (
                  <ChecklistItem
                    key={label}
                    label={label}
                    checked={ticked[i]}
                    onToggle={() => toggle(i)}
                    reduce={reduce}
                  />
                ))}
              </ul>

              <div className="mt-auto flex flex-col items-center gap-3 pt-7">
                <motion.span
                  className="inline-block"
                  initial={false}
                  animate={done && !reduce ? { rotate: [0, -5, 4, -2, 0] } : { rotate: 0 }}
                  transition={{ duration: 0.7, delay: 0.6 }}
                >
                  <ChatButton href={chatHref} />
                </motion.span>
                {links.length > 0 && (
                  <p className="font-hand text-center text-base text-muted">
                    or find me on{" "}
                    {links.map((link, i) => (
                      <span key={link.label}>
                        {i > 0 && " · "}
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent-deep underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                        >
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </div>

            <div className="order-1 md:order-2">
              <PictureFrame layers={count} reduce={reduce} />
            </div>
          </div>

          {/* Stamp in the corner, and the postmark that lands on it at the end. */}
          <div className="pointer-events-none absolute -top-5 -right-3 w-14 rotate-6 md:-right-5 md:w-16">
            <Stamp name="compass" caption="ATLAS" className="bg-note" />
          </div>
          {done && (
            <motion.div
              className="pointer-events-none absolute -top-9 right-4 w-36 text-accent-deep/80 md:right-6 md:w-44"
              initial={reduce ? false : { opacity: 0, scale: 1.9, rotate: -22 }}
              animate={{ opacity: 1, scale: 1, rotate: -8 }}
              transition={{ type: "spring", stiffness: 280, damping: 15, delay: 0.2 }}
            >
              <Postmark top="CARTIVELLE" bottom="LET'S CHAT" {...postmarkDate()} />
            </motion.div>
          )}
        </motion.article>
      </div>

      {/* Room for the note to slide into; the hint sits here until then. */}
      <div className="flex h-44 items-start justify-center pt-8">
        <motion.p
          className="font-hand text-lg text-muted-light"
          initial={false}
          animate={{ opacity: done ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        >
          psst&hellip; tick all three
        </motion.p>
      </div>
    </div>
  );
}

function postmarkDate() {
  const now = new Date();
  return {
    line1: now.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase(),
    line2: String(now.getFullYear()),
  };
}

function ChecklistItem({
  label,
  checked,
  onToggle,
  reduce,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
  reduce: boolean;
}) {
  // Bumped on every tick so the little burst replays.
  const [burst, setBurst] = useState(0);

  return (
    <li className="border-b border-dashed border-accent/45 last:border-b-0">
      <label className="flex cursor-pointer items-center gap-3 py-3">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={() => {
            if (!checked) setBurst((b) => b + 1);
            onToggle();
          }}
        />
        <span className="relative h-7 w-7 shrink-0 rounded-sm text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
          <svg
            viewBox="0 0 28 28"
            className="h-full w-full overflow-visible"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path
              d="M5 6 C11 4.8 18 5 23 5.4 C23.6 11 23.4 17 23 22.6 C17 23.2 11 23.3 5.6 22.8 C5 17 4.8 11 5 6 Z"
              strokeWidth="1.8"
            />
            <motion.path
              d="M8.5 14.5 L12.5 19.5 L25.5 3"
              strokeWidth="2.6"
              className="text-accent-deep"
              initial={false}
              animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: "easeOut" }}
            />
            {burst > 0 && checked && !reduce && (
              <motion.g
                key={burst}
                strokeWidth="1.8"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.1, 1.15, 1.2] }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ originX: "14px", originY: "14px" }}
              >
                <path d="M3 3 L-2 -2" />
                <path d="M14 1 L14 -5" />
                <path d="M1 14 L-5 14" />
              </motion.g>
            )}
          </svg>
        </span>
        <motion.span
          className="font-hand relative text-xl text-accent-deep md:text-2xl"
          initial={false}
          animate={{ opacity: checked ? 0.6 : 1 }}
          transition={{ duration: 0.3 }}
        >
          {label}
          {/* A wobbly pen line through the text once it's ticked. */}
          <svg
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-1/2 -left-[3%] h-3 w-[106%] -translate-y-1/2 overflow-visible"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            aria-hidden
          >
            <motion.path
              d="M1 6 C12 3 22 7 34 5 S56 3 68 6 S88 4 99 4.5"
              strokeWidth="1.8"
              initial={false}
              animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.4, delay: reduce || !checked ? 0 : 0.15, ease: "easeOut" }}
            />
          </svg>
        </motion.span>
      </label>
    </li>
  );
}

/** "let's chat!" with a loose, twice-drawn pen outline. */
function ChatButton({ href }: { href: string }) {
  return (
    <motion.a
      href={href}
      className="font-hand relative inline-flex px-8 py-2.5 text-xl text-accent-deep"
      whileHover={{ rotate: -2, scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      <svg
        viewBox="0 0 160 52"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-accent"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path
          d="M6 8 C40 4 110 6 154 5 C156 18 155 34 153 47 C110 49 50 48 7 46 C5 34 4 20 6 8 Z"
          strokeWidth="2.2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M9 6 C50 7 120 3 152 8 C153 22 156 36 151 44 C100 50 40 46 4 48 C7 34 3 18 9 6"
          strokeWidth="1.2"
          opacity="0.55"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="relative">let&rsquo;s chat!</span>
    </motion.a>
  );
}

/** The picture side: a hand-drawn frame around the layered painting. */
function PictureFrame({ layers, reduce }: { layers: number; reduce: boolean }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px]">
      <div className="absolute inset-[5%] overflow-hidden rounded-[14px] bg-note">
        <PostcardScene layers={layers} reduce={reduce} />
      </div>
      <motion.p
        className="font-hand pointer-events-none absolute inset-0 flex items-center justify-center px-12 text-center text-lg leading-snug text-muted-light"
        initial={false}
        animate={{ opacity: layers ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        tick a box to paint the picture
      </motion.p>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-accent"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path
          d="M5 6 C30 3.5 70 4.5 95 4 C96.5 30 96 70 95.5 95 C70 96.5 30 96 5.5 95.5 C3.5 70 4 30 5 6 Z"
          strokeWidth="7"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M6.5 4.5 C35 5.5 72 3 94 6 C95 35 97.5 68 94 96 C66 94.5 28 97 4 94 C5.5 68 3 34 6.5 4.5"
          strokeWidth="1.6"
          opacity="0.6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
