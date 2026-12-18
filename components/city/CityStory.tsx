"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { CONTOUR_PATHS } from "@/lib/contours";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type Tone = "paper" | "kraft" | "ink";

/** Paper is transparent so the notebook grid shows through. */
const TONE_BG: Record<Tone, string> = {
  paper: "rgba(246, 239, 224, 0)",
  kraft: "rgba(230, 207, 168, 0.82)",
  ink: "rgba(33, 33, 33, 1)",
};

const ToneContext = createContext<(tone: Tone) => void>(() => {});

/** Faint topographic lines that stay put behind the story and drift slowly. */
function ContourLayer() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 6]);

  return (
    // Fills the story; the sticky screen-sized child stays put while it scrolls,
    // and overflow-clip (not hidden, which would break sticky) keeps it out of the footer.
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-clip text-accent"
    >
      <div className="sticky top-0 h-dvh overflow-hidden">
        <motion.svg
          style={reduce ? undefined : { y, rotate }}
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid slice"
          className="absolute -inset-[12%] h-[124%] w-[124%] opacity-[0.17]"
          fill="none"
          stroke="currentColor"
        >
          {CONTOUR_PATHS.map((d, i) => (
            <path key={i} d={d} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
        </motion.svg>
      </div>
    </div>
  );
}

/**
 * Wraps a city story. The background colour follows whichever ToneSection is
 * crossing the middle of the screen (cream -> kraft -> ink -> cream), the way the
 * reference site shifts colour between chapters.
 */
export function CityStory({ children }: { children: React.ReactNode }) {
  const [tone, setTone] = useState<Tone>("paper");
  const reduce = useReducedMotion();

  return (
    <ToneContext.Provider value={setTone}>
      {/* overflow-x-clip: things sliding or tilting in from the side must not widen the page (and, unlike hidden, it keeps sticky working). */}
      <motion.div
        className="relative overflow-x-clip"
        data-tone={tone}
        initial={false}
        animate={{ backgroundColor: TONE_BG[tone] }}
        transition={{ duration: reduce ? 0 : 0.6, ease }}
      >
        <ContourLayer />
        {children}
      </motion.div>
    </ToneContext.Provider>
  );
}

/** A chapter of the story that sets the background tone while it's centred on screen. */
export function ToneSection({
  tone,
  children,
  className,
}: {
  tone: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const setTone = useContext(ToneContext);
  // A line a little below centre, so the next chapter's colour arrives as its heading comes up.
  const centred = useInView(ref, { margin: "-58% 0px -42% 0px" });

  useEffect(() => {
    if (centred) setTone(tone);
  }, [centred, tone, setTone]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
    </div>
  );
}
