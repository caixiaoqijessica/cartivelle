"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/cart";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { staggerItem } from "@/lib/motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article
      variants={staggerItem}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface/50 transition-shadow hover:shadow-sm"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-border px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-muted">
            {product.category}
          </span>
          {product.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-background px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div>
          <h2 className="heading-display text-xl text-foreground md:text-2xl">
            {product.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {product.description}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-2">
          <p className="text-sm font-medium tracking-wide text-foreground">
            {formatPrice(product.price)}
          </p>
          <AddToCartButton productId={product.id} />
        </div>

        {product.citySlug && (
          <Link
            href={`/city/${product.citySlug}`}
            className="text-xs text-muted transition-colors hover:text-accent"
          >
            From the {product.citySlug} collection →
          </Link>
        )}
      </div>
    </motion.article>
  );
}
