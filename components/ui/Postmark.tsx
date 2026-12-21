"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * A round ink postmark with wavy cancellation lines. Text runs around the
 * ring; colour comes from `currentColor`. Original drawing.
 */
export function Postmark({
  top,
  bottom,
  line1,
  line2,
  className,
}: {
  top: string;
  bottom: string;
  line1: string;
  line2: string;
  className?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const topArc = `${id}-top`;
  const bottomArc = `${id}-bottom`;
  const rough = `${id}-rough`;

  return (
    <svg
      viewBox="0 0 230 124"
      className={cn("h-auto w-full", className)}
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <defs>
        <path id={topArc} d="M 18 62 A 44 44 0 0 1 106 62" />
        <path id={bottomArc} d="M 13 62 A 49 49 0 0 0 111 62" />
        {/* slightly uneven ink */}
        <filter id={rough}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>
      <g filter={`url(#${rough})`}>
        <circle cx="62" cy="62" r="58" strokeWidth="2.6" />
        <circle cx="62" cy="62" r="36" strokeWidth="1.2" />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M126 ${38 + i * 16} q 13 -7 26 0 t 26 0 t 26 0 t 24 0`}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ))}
        <g
          fill="currentColor"
          stroke="none"
          style={{ fontFamily: "var(--font-dm-mono), ui-monospace, monospace" }}
        >
          <text fontSize="10" letterSpacing="3">
            <textPath href={`#${topArc}`} startOffset="50%" textAnchor="middle">
              {top}
            </textPath>
          </text>
          <text fontSize="9" letterSpacing="2.5">
            <textPath href={`#${bottomArc}`} startOffset="50%" textAnchor="middle">
              {bottom}
            </textPath>
          </text>
          <text x="62" y="60" fontSize="13" letterSpacing="2" textAnchor="middle">
            {line1}
          </text>
          <text x="62" y="76" fontSize="11" letterSpacing="2" textAnchor="middle">
            {line2}
          </text>
        </g>
      </g>
    </svg>
  );
}
