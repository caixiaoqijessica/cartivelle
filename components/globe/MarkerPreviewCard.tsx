"use client";

import Image from "next/image";
import type { CityPreview } from "@/lib/types";

interface MarkerPreviewCardProps {
  preview: CityPreview;
}

export function MarkerPreviewCard({ preview }: MarkerPreviewCardProps) {
  const { city } = preview;

  return (
    <div className="pointer-events-none w-52 rounded-xl border border-border/80 bg-background/95 p-3 shadow-xl backdrop-blur-sm">
      <div className="relative mb-2 h-28 overflow-hidden rounded-md">
        <Image
          src={city.heroImage}
          alt={`${city.name} preview`}
          fill
          className="object-cover"
          sizes="208px"
        />
      </div>
      <p className="heading-display text-lg leading-tight text-foreground">
        {city.name}
      </p>
      <p className="text-xs tracking-wide text-muted">{city.country}</p>
    </div>
  );
}
