import { cn } from "@/lib/utils";

interface PaperCardProps {
  children: React.ReactNode;
  className?: string;
  /** Tilt in degrees, like a note dropped on a desk. */
  rotate?: number;
  /** Strip of washi tape across the top edge. */
  tape?: boolean;
  /** `note` is bright paper; `kraft` is a brown-paper scrap. */
  tone?: "note" | "kraft";
}

/**
 * A torn-paper scrap with a soft shadow. The shadow sits on the wrapper because
 * clip-path (the torn edge) would otherwise cut it off.
 */
export function PaperCard({
  children,
  className,
  rotate = 0,
  tape = false,
  tone = "note",
}: PaperCardProps) {
  return (
    <div
      className={cn("paper-shadow relative", className)}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      <div
        className={cn(
          "torn-edge paper-grain px-6 py-6 md:px-8 md:py-7",
          tone === "note" ? "bg-note" : "bg-kraft"
        )}
      >
        {children}
      </div>
      {tape && (
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-accent/45 shadow-sm"
          style={{
            clipPath:
              "polygon(0 8%, 4% 0, 8% 12%, 12% 0, 88% 0, 92% 12%, 96% 0, 100% 8%, 100% 92%, 96% 100%, 92% 88%, 88% 100%, 12% 100%, 8% 88%, 4% 100%, 0 92%)",
          }}
        />
      )}
    </div>
  );
}
