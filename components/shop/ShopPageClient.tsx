"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StickerSheet } from "@/components/shop/StickerSheet";
import { downloads, isOnSale } from "@/data/downloads";
import { EmailSignup } from "@/components/signup/EmailSignup";
import { COMMISSIONS_OPEN } from "@/data/commissions";
import { fadeInUp } from "@/lib/motion";

interface ShopPageClientProps {
  products: Product[];
}

export function ShopPageClient({ products }: ShopPageClientProps) {
  if (products.length > 0) {
    return (
      <div className="pt-16">
        <section className="section-padding">
          <div className="container-narrow">
            <motion.div {...fadeInUp}>
              <SectionHeading title="Shop" subtitle="Postcards from the atlas" align="center" />
            </motion.div>
            <ProductGrid products={products} />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <section className="overflow-x-clip pt-20 pb-20 md:pt-32 md:pb-28">
        <div className="container-narrow grid items-center gap-14 md:grid-cols-2 md:gap-20">
          <motion.div {...fadeInUp} className="pt-8 md:order-2 md:pt-0">
            <StickerSheet />
          </motion.div>

          <div>
            <h1 className="heading-display text-5xl text-foreground md:text-6xl">
              Paintings to download
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              Stickers, notebooks and full-size paintings from the places in this atlas. They&rsquo;re
              all files, so they arrive straight away and there&rsquo;s nothing to post.
            </p>
            {!downloads.some(isOnSale) && (
              <p className="font-hand mt-8 text-3xl text-accent-deep">On sale in March 2027</p>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-kraft/40 py-16 md:py-20">
        <div className="container-narrow grid gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="heading-display text-3xl text-foreground md:text-4xl">
              {downloads.some(isOnSale) ? "In the shop" : "What I'm making"}
            </h2>
            <ul className="mt-4">
              {downloads.map((item) => (
                <li key={item.title} className="border-b border-accent/25 py-4 last:border-0">
                  <h3 className="font-hand text-xl text-accent-deep">{item.title}</h3>
                  <p className="leading-relaxed text-muted">{item.note}</p>
                  {isOnSale(item) && (
                    <p className="mt-3 flex flex-wrap items-center gap-4">
                      <span className="font-medium text-foreground">{item.price}</span>
                      <a
                        href={item.buyUrl}
                        className="inline-flex min-h-11 items-center rounded-full bg-accent-deep px-6 text-sm text-note transition-colors hover:bg-foreground"
                      >
                        Get the files
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="heading-display text-3xl text-foreground md:text-4xl">
              Have a place painted
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              A home, a café, a wedding venue or a city that matters to you.{" "}
              {COMMISSIONS_OPEN ? "Commissions are open now." : "Commissions open in March 2027."}
            </p>
            <Link
              href="/commissions"
              className="mt-7 inline-flex min-h-11 items-center rounded-full border border-accent px-6 py-3 text-sm tracking-wide text-foreground transition-colors hover:bg-accent/10"
            >
              {COMMISSIONS_OPEN ? "See sizes and prices" : "Tell me what you'd like"}
            </Link>
          </div>

        </div>
      </section>

      <EmailSignup />
    </div>
  );
}
