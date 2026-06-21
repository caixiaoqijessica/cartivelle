"use client";

import Image from "next/image";
import type { CityPreview } from "@/lib/types";

interface MarkerPreviewCardProps {
  preview: CityPreview;
}

export function MarkerPreviewCard({ preview }: MarkerPreviewCardProps) {
  const { city, photos, watercolor } = preview;

  return (
    <div className="pointer-events-none w-52 rounded-xl border border-border/80 bg-background/95 p-3 shadow-xl backdrop-blur-sm">
      <div className="mb-2 flex gap-1.5">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="relative h-14 flex-1 overflow-hidden rounded-md"
          >
            <Image
              src={photo.url}
              alt={photo.alt}
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
        ))}
        {watercolor && (
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md ring-1 ring-accent/30">
            <Image
              src={watercolor.url}
              alt={watercolor.alt}
              fill
              className="object-cover"
              sizes="56px"
            />
          </div>
        )}
      </div>
      <p className="heading-display text-lg leading-tight text-foreground">
        {city.name}
      </p>
      <p className="text-xs tracking-wide text-muted">{city.country}</p>
    </div>
  );
}
