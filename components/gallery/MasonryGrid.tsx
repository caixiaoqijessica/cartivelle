"use client";

import Image from "next/image";
import type { GalleryImage } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MasonryGridProps {
  images: GalleryImage[];
  /** Place names by slug, for the captions. */
  cityNames: Record<string, string>;
  onImageClick: (index: number) => void;
}

/** Small, uneven tilts, so the prints look stuck in by hand. */
const TILTS = ["-rotate-[1.4deg]", "rotate-[0.9deg]", "-rotate-[0.6deg]", "rotate-[1.6deg]", "rotate-[0.4deg]"];
const TAPES = ["left-1/2 -translate-x-1/2 -rotate-3", "left-4 -rotate-12", "right-4 rotate-9"];

/** The photos as prints taped to the page, like the ones on the city pages. */
export function MasonryGrid({ images, cityNames, onImageClick }: MasonryGridProps) {
  if (images.length === 0) {
    return (
      <p className="py-16 text-center text-muted">
        No pictures from that place and year. Try &ldquo;All&rdquo;.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 items-start gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-7 md:gap-y-11 lg:grid-cols-5">
      {images.map((image, index) => {
        const place = cityNames[image.citySlug] ?? image.citySlug;
        return (
          <button
              key={image.id}
              type="button"
              onClick={() => onImageClick(index)}
              aria-label={`Open larger: ${image.alt}`}
              className={cn(
                "paper-shadow relative block w-full bg-note p-2 pb-1 text-left transition-transform duration-300 hover:rotate-0 focus-visible:rotate-0 motion-safe:hover:-translate-y-1 md:p-2.5 md:pb-1.5",
                TILTS[index % TILTS.length]
              )}
            >
              <span className="relative block overflow-hidden" style={{ aspectRatio: image.aspectRatio }}>
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 20vw"
                  priority={index < 5}
                />
              </span>
              <span className="font-hand block py-1.5 text-lg leading-tight text-accent-deep md:text-xl">
                {image.type === "watercolor" ? `${place}, watercolour` : place}
              </span>
              <span
                aria-hidden
                className={cn("absolute -top-2.5 h-5 w-14 bg-accent/45 md:w-16", TAPES[index % TAPES.length])}
              />
            </button>
        );
      })}
    </div>
  );
}
