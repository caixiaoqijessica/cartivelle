import { cn } from "@/lib/utils";

/**
 * Original line-art travel icons, drawn on a 48x48 grid with a single
 * round-capped stroke so they read as pen drawings. Replace these with your own
 * illustrations (same names) when they are ready; nothing else needs to change.
 */
export const stampIconNames = [
  "compass",
  "plane",
  "camera",
  "suitcase",
  "brush",
  "sun",
  "mountain",
  "palette",
  "pin",
] as const;

export type StampIconName = (typeof stampIconNames)[number];

const paths: Record<StampIconName, React.ReactNode> = {
  compass: (
    <>
      <circle cx="24" cy="24" r="14" />
      <path d="M24 12.5 28 24 24 35.5 20 24Z" />
      <path d="M24 7v3M24 38v3M7 24h3M38 24h3" />
    </>
  ),
  plane: (
    <>
      <path d="M8 22 40 10 30 38 23 27Z" />
      <path d="M23 27 40 10" />
    </>
  ),
  camera: (
    <>
      <rect x="8" y="16" width="32" height="21" rx="3" />
      <path d="M17.5 16 20 11.5h8l2.5 4.5" />
      <circle cx="24" cy="26.5" r="6" />
      <path d="M34 21h2" />
    </>
  ),
  suitcase: (
    <>
      <rect x="9" y="17" width="30" height="21" rx="3" />
      <path d="M19 17v-4h10v4M17 17v21M31 17v21" />
    </>
  ),
  brush: (
    <>
      <path d="m34 8 6 6-18 18-6-6Z" />
      <path d="M16 26c-4 2-4 8-8 12 6 0 12 0 14-6" />
    </>
  ),
  sun: (
    <>
      <circle cx="24" cy="24" r="7" />
      <path d="M24 8v5M24 35v5M8 24h5M35 24h5M12.7 12.7l3.5 3.5M31.8 31.8l3.5 3.5M12.7 35.3l3.5-3.5M31.8 16.2l3.5-3.5" />
    </>
  ),
  mountain: (
    <>
      <path d="M6 37 18 17l8 12 5-8 11 16Z" />
      <circle cx="34" cy="12" r="3" />
    </>
  ),
  palette: (
    <>
      <path d="M24 9C14 9 7 16 7 25s7 14 14 14c4 0 3-4 6-5 4-1 14 2 14-9C41 16 33 9 24 9Z" />
      <circle cx="16" cy="23" r="2" />
      <circle cx="22" cy="15.5" r="2" />
      <circle cx="31" cy="16.5" r="2" />
    </>
  ),
  pin: (
    <>
      <path d="M24 40S11 28 11 20a13 13 0 0 1 26 0c0 8-13 20-13 20Z" />
      <circle cx="24" cy="20" r="4.5" />
    </>
  ),
};

export function StampIcon({
  name,
  className,
}: {
  name: StampIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-full w-full", className)}
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}

/**
 * A postage-stamp tile: dotted perforation edge, inner keyline, icon.
 * Colour comes from `currentColor`, so set it with a text-* class.
 */
export function Stamp({
  name,
  className,
  caption,
}: {
  name: StampIconName;
  className?: string;
  caption?: string;
}) {
  return (
    <div className={cn("relative aspect-[4/5] w-full text-accent", className)}>
      <svg
        viewBox="0 0 64 80"
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="currentColor"
        aria-hidden
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="76"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="0 5.2"
        />
        <rect x="8" y="8" width="48" height="64" strokeWidth="1" opacity="0.7" />
      </svg>
      <div className="absolute inset-x-[20%] top-[16%] bottom-[32%]">
        <StampIcon name={name} />
      </div>
      {caption && (
        <span
          className="label-mono absolute inset-x-0 bottom-[14%] text-center whitespace-nowrap"
          // inline: .label-mono is unlayered CSS and would beat Tailwind size utilities
          style={{ fontSize: "0.42rem", letterSpacing: "0.08em" }}
        >
          {caption}
        </span>
      )}
    </div>
  );
}
