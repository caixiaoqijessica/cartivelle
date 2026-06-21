"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { GalleryImage } from "@/lib/types";

interface MasonryGridProps {
  images: GalleryImage[];
  onImageClick: (index: number) => void;
}

export function MasonryGrid({ images, onImageClick }: MasonryGridProps) {
  if (images.length === 0) {
    return (
      <p className="py-16 text-center text-muted">
        No images match the selected filters.
      </p>
    );
  }

  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {images.map((image, index) => (
        <motion.button
          key={image.id}
          type="button"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03, duration: 0.4 }}
          onClick={() => onImageClick(index)}
          className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          style={{ aspectRatio: image.aspectRatio }}
        >
          <div className="relative h-full w-full">
            <Image
              src={image.url}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/10" />
            <span className="absolute bottom-3 left-3 rounded-full bg-background/80 px-2.5 py-1 text-xs tracking-wide text-muted backdrop-blur-sm capitalize">
              {image.type}
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
