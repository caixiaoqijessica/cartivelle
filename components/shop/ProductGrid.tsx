"use client";

import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/shop/ProductCard";
import { staggerContainer } from "@/lib/motion";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-60px" }}
      className="grid gap-8 md:grid-cols-2 md:gap-10"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </motion.div>
  );
}
