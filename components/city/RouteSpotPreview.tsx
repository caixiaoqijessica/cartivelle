"use client";

import Image from "next/image";
import type { RouteStop } from "@/lib/types";

interface RouteSpotPreviewProps {
  stop: RouteStop;
  className?: string;
}

export function RouteSpotPreview({ stop, className }: RouteSpotPreviewProps) {
  return (
    <div
      className={`w-48 rounded-xl border border-border/80 bg-background/95 p-3 shadow-xl backdrop-blur-sm ${className ?? ""}`}
    >
      {stop.imageUrl && (
        <div className="relative mb-2 h-24 overflow-hidden rounded-md">
          <Image
            src={stop.imageUrl}
            alt={stop.name}
            fill
            className="object-cover"
            sizes="192px"
          />
        </div>
      )}
      <p className="heading-display text-base leading-tight text-foreground">
        <span className="text-accent-deep">{stop.order}.</span> {stop.name}
      </p>
      {stop.note && (
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
          {stop.note}
        </p>
      )}
    </div>
  );
}
