"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { PenWipe } from "@/components/motion/PenWipe";
import { StampIcon } from "@/components/ui/StampIcons";
import { ease } from "@/lib/motion";
import { WELCOME_SEEN_KEY } from "@/lib/welcome";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * First-visit welcome: "Welcome to Jessica's digital atlas" writes itself on in
 * pen script, holds, then the sheet fades away to reveal the globe. Plays once
 * per browser session; click, tap or any key skips it.
 */
export function WelcomeIntro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const [skip, setSkip] = useState(false);
  const [visible, setVisible] = useState(true);
  const [written, setWritten] = useState(false);
  const finished = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  // Already seen this session: render nothing (no exit animation, no flash).
  useIsoLayoutEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(WELCOME_SEEN_KEY) === "1";
    } catch {}
    if (seen) {
      finished.current = true;
      setSkip(true);
      onDoneRef.current();
    }
  }, []);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem(WELCOME_SEEN_KEY, "1");
    } catch {}
    setVisible(false);
  }, []);

  // Hold the finished line for a moment, then leave.
  useEffect(() => {
    if (!written) return;
    const t = setTimeout(finish, reduce ? 1200 : 1300);
    return () => clearTimeout(t);
  }, [written, finish, reduce]);

  // Any key skips.
  useEffect(() => {
    if (skip || !visible) return;
    const onKey = () => finish();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skip, visible, finish]);

  // No page scrolling underneath while it's up.
  useEffect(() => {
    if (skip) return;
    if (visible) lenis?.stop();
    else lenis?.start();
  }, [skip, visible, lenis]);

  if (skip) return null;

  return (
    <AnimatePresence onExitComplete={() => onDoneRef.current()}>
      {visible && (
        <motion.div
          key="welcome"
          className="welcome-intro paper-grid paper-grain fixed inset-0 z-[90] flex cursor-pointer flex-col items-center justify-center px-6 text-center"
          initial={false}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          transition={{ duration: 0.9, ease }}
          onClick={finish}
        >
          <motion.span
            className="mb-6 h-12 w-12 text-accent"
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1.2, ease }}
          >
            <StampIcon name="compass" />
          </motion.span>

          <p className="font-script leading-[1.15] text-foreground">
            <PenWipe
              delay={0.4}
              duration={1}
              className="block px-[0.2em] text-4xl text-muted md:text-5xl"
            >
              Welcome to
            </PenWipe>
            <PenWipe
              delay={1.2}
              duration={1.8}
              onComplete={() => setWritten(true)}
              className="block px-[0.25em] pb-[0.1em] text-6xl md:text-8xl lg:text-9xl"
            >
              Jessica&rsquo;s digital atlas
            </PenWipe>
          </p>

          <svg
            viewBox="0 0 300 16"
            className="mt-2 h-4 w-[min(80vw,520px)] text-accent"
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
              transition={{ delay: reduce ? 0 : 2.7, duration: 0.8, ease }}
            />
          </svg>

          <motion.p
            className="label-mono absolute bottom-10 text-muted-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            click anywhere to begin
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
