import { cn } from "@/lib/utils";

/**
 * Original paper-airplane drawing, nose pointing right. Two folded wings, a
 * terracotta centre fold and a thin ink outline so it reads as a pen sketch.
 * Used by the page transition and the header scroll indicator.
 */
export function PaperPlane({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      className={cn("h-full w-full", className)}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M62 20 4 4l18 16Z" fill="#f6efe0" stroke="#2b2724" strokeWidth="1.4" />
      <path d="M62 20H22l-6 16Z" fill="#dccdb0" stroke="#2b2724" strokeWidth="1.4" />
      <path d="M62 20H22" stroke="#c17f59" strokeWidth="1.8" />
      <path d="m22 20-6 16" stroke="#2b2724" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
