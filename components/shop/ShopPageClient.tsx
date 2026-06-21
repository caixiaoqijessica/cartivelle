"use client";

import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/motion";

interface ShopPageClientProps {
  products: Product[];
}

export function ShopPageClient({ products }: ShopPageClientProps) {
  return (
    <div className="pt-16">
      <section className="section-padding">
        <div className="container-narrow">
          <motion.div {...fadeInUp}>
            <SectionHeading
              title="Shop"
              subtitle="Tools for painted journeys"
              align="center"
            />
          </motion.div>

          <motion.p
            {...fadeInUp}
            className="mx-auto mb-12 max-w-2xl text-center text-sm leading-relaxed text-muted md:text-base"
          >
            A small collection of travel-ready watercolour essentials — curated
            with the same care as the sketches in our atlas. Each piece is
            chosen for plein air work and journal-sized compositions.
          </motion.p>

          <ProductGrid products={products} />
        </div>
      </section>
    </div>
  );
}
