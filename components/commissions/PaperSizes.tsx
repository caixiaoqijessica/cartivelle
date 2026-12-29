import type { CommissionKind } from "@/data/commissions";
import { cn } from "@/lib/utils";

/** Paper drawn to scale: one millimetre is one pixel, so the sizes compare truthfully. */
const PAPER = {
  A6: { width: 148, height: 105 },
  A5: { width: 148, height: 210 },
  A4: { width: 210, height: 297 },
  A4wide: { width: 297, height: 210 },
};

function Sheet({
  size,
  className,
  children,
}: {
  size: keyof typeof PAPER;
  className?: string;
  children: React.ReactNode;
}) {
  const { width, height } = PAPER[size];
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("absolute bg-note shadow-md", className)}
      style={{ width, height }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const House = () => (
  <path d="M32 164V98l42-34 42 34v66ZM24 104l50-41 50 41M66 164v-34h18v34M44 112h14v16H44zM92 112h14v16H92zM98 82V66h10v24M16 164h116M20 164c-6-14 2-26 6-26s10 12 6 26" />
);

/** The paper each commission is painted on, with a pencil outline of what goes on it. */
export function PaperSizes({ kind }: { kind: CommissionKind }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative w-full max-w-[300px] text-accent-deep/70 md:h-[300px]",
        { postcard: "h-[112px]", place: "h-[300px]", map: "h-[215px]" }[kind]
      )}
    >
      {kind === "postcard" && (
        <Sheet size="A6" className="bottom-0 left-0 -rotate-2">
          <path d="M12 84 48 40l24 28 16-18 46 34M12 84h124M112 28a9 9 0 1 0 .1 0M22 94h40M74 94h28" />
        </Sheet>
      )}
      {kind === "place" && (
        <>
          <Sheet size="A4" className="bottom-0 left-[72px] rotate-2 text-accent-deep/35">
            <g transform="translate(28 54) scale(1.12)">
              <House />
            </g>
          </Sheet>
          <Sheet size="A5" className="bottom-0 left-0 -rotate-2">
            <House />
          </Sheet>
        </>
      )}
      {kind === "map" && (
        <Sheet size="A4wide" className="bottom-0 left-0 rotate-1">
          <path d="M99 0v210M198 0v210" strokeWidth="1" opacity="0.35" />
          <path d="M42 160c30-50 44-20 62-62s52-40 74-14 32 60 76 10" strokeDasharray="1 7" strokeWidth="2.4" />
          {[
            [42, 160],
            [104, 98],
            [150, 66],
            [206, 116],
            [254, 94],
          ].map(([x, y]) => (
            <path
              key={x}
              d={`M${x} ${y}s-9-9-9-16a9 9 0 0 1 18 0c0 7-9 16-9 16Z`}
              fill="var(--color-note)"
            />
          ))}
          <path d="M246 164v28M232 178h28M246 160l4 8h-8Z" />
        </Sheet>
      )}
    </div>
  );
}
