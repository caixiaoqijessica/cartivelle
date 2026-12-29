import { CatArt, EmptyTube } from "@/components/about/passport/EasterEggs";
import { cn } from "@/lib/utils";

const LINE = "#2f4a7a";

/** The white edge a sticker is cut out with, and the shadow under it. */
const DIE_CUT =
  "drop-shadow(2.5px 0 0 #fff) drop-shadow(-2.5px 0 0 #fff) drop-shadow(0 2.5px 0 #fff) drop-shadow(0 -2.5px 0 #fff) drop-shadow(0 3px 4px rgba(40,30,20,0.28))";

function Sticker({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span className={cn("absolute block", className)} style={{ filter: DIE_CUT }}>
      {children}
    </span>
  );
}

function Art({ viewBox, children }: { viewBox: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      className="block w-full"
      fill="none"
      stroke={LINE}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** A sheet of stickers on the checked pattern that image apps use for "transparent". */
export function StickerSheet() {
  return (
    <figure className="mx-auto w-[88%] max-w-md md:w-full">
      <div
        className="relative aspect-[5/6] rotate-2 rounded-2xl border border-border shadow-lg"
        style={{
          backgroundColor: "#fdfbf5",
          backgroundImage: "conic-gradient(#ebe4d4 25%, transparent 0 50%, #ebe4d4 0 75%, transparent 0)",
          backgroundSize: "26px 26px",
        }}
      >
        <Sticker className="top-[7%] left-[8%] w-[34%] -rotate-3">
          <CatArt className="aspect-[60/72] w-full" />
        </Sticker>

        {/* granny's shopfront */}
        <Sticker className="top-[8%] right-[7%] w-[43%] rotate-3">
          <Art viewBox="0 0 120 112">
            <path d="M12 40h96v66H12Z" fill="#fff4cf" />
            <path d="M8 16h104l4 22H4Z" fill="#a8402f" />
            <path d="M28 16l-4 22M48 16l-2 22M72 16l2 22M92 16l4 22" stroke="#f8f2e4" strokeWidth="7" />
            <path d="M4 38c3 8 15 8 18 0 3 8 15 8 18 0 3 8 15 8 18 0 3 8 15 8 18 0 3 8 15 8 18 0 3 8 18 8 22 0" fill="#f8f2e4" />
            <path d="M74 54h24v52H74Z" fill="#6b4a3a" fillOpacity=".75" />
            <path d="M22 56h42v32H22ZM22 72h42M43 56v32" fill="#cfe0dc" />
            <circle cx="79" cy="82" r="1.500" fill={LINE} />
          </Art>
        </Sticker>

        {/* a window with flowers */}
        <Sticker className="top-[45%] left-[7%] w-[30%] rotate-2">
          <Art viewBox="0 0 80 96">
            <path d="M12 8h56v62H12Z" fill="#fff4cf" />
            <path d="M40 8v62M12 38h56" />
            <path d="M8 72h64l-5 16H13Z" fill="#a8402f" fillOpacity=".85" />
            <path d="M14 72c-4-13 9-15 11-6 2-13 14-12 14 0 4-12 15-11 14 1 5-10 15-6 12 5Z" fill="#3d6b4f" />
            <g fill="#f59ac0" stroke="none">
              <circle cx="22" cy="63" r="4" />
              <circle cx="40" cy="60" r="4" />
              <circle cx="57" cy="63" r="4" />
            </g>
          </Art>
        </Sticker>

        {/* a street lamp */}
        <Sticker className="top-[46%] left-[45%] w-[15%] -rotate-6">
          <Art viewBox="0 0 40 66">
            <path d="M20 4v8M10 12h20l6 10H4Z" fill="#6b4a3a" />
            <path d="M6 22h28l-5 32H11Z" fill="#f2c14e" />
            <path d="M20 22v32M11 54h18v6H11Z" fill="none" />
          </Art>
        </Sticker>

        {/* a sketchbook */}
        <Sticker className="right-[7%] bottom-[29%] w-[27%] rotate-6">
          <Art viewBox="0 0 76 62">
            <path d="M4 10 38 14 72 10v42l-34 5-34-5Z" fill="#f8f2e4" />
            <path d="M38 14v43" />
            <path d="M44 44l8-14 6 8 4-5 6 9Z" fill="#8fa9a5" />
            <circle cx="62" cy="23" r="3.500" fill="#f2c14e" />
            <path d="M10 24h20M10 32h16M10 40h19" strokeWidth="1.2" />
          </Art>
        </Sticker>

        <Sticker className="bottom-[8%] left-[9%] w-[42%] -rotate-6">
          <EmptyTube className="block w-full" />
        </Sticker>

        {/* paw prints */}
        <Sticker className="right-[10%] bottom-[7%] w-[24%] rotate-12">
          <svg viewBox="0 0 60 52" className="block w-full" fill="#2b2724" aria-hidden>
            <path d="M30 24c9 0 16 9 14 16s-9 5-14 5-12 2-14-5 5-16 14-16Z" />
            <ellipse cx="12" cy="20" rx="5" ry="7" transform="rotate(-25 12 20)" />
            <ellipse cx="23" cy="11" rx="5" ry="8" />
            <ellipse cx="37" cy="11" rx="5" ry="8" />
            <ellipse cx="48" cy="20" rx="5" ry="7" transform="rotate(25 48 20)" />
          </svg>
        </Sticker>
      </div>
      <figcaption className="font-hand mt-6 text-center text-lg text-muted">
        sketches for now, the real ones are watercolours
      </figcaption>
    </figure>
  );
}
