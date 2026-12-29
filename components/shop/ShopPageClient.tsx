"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PostcardFan } from "@/components/shop/PostcardFan";
import { isPostcardSetOnSale, postcardSet } from "@/data/postcard-set";
import { EmailSignup } from "@/components/signup/EmailSignup";
import { COMMISSIONS_OPEN } from "@/data/commissions";
import { fadeInUp } from "@/lib/motion";

interface ShopPageClientProps {
  products: Product[];
}

/** What comes after the first set. */
const LATER = [
  { title: "Printable postcards", note: "Download one, print it at home and post it." },
  { title: "Greeting cards", note: "Blank inside, for a longer letter." },
  { title: "Prints", note: "Favourite places, large enough to frame." },
];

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

  const onSale = isPostcardSetOnSale(postcardSet);

  return (
    <div className="pt-16">
      <section className="overflow-x-clip pt-20 pb-20 md:pt-32 md:pb-28">
        <div className="container-narrow grid items-center gap-14 md:grid-cols-2 md:gap-20">
          <motion.div {...fadeInUp} className="pt-8 md:order-2 md:pt-0">
            <PostcardFan images={postcardSet.images} />
          </motion.div>

          <div>
            <h1 className="heading-display text-5xl text-foreground md:text-6xl">
              Five postcards from the atlas
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              The first set from the shop: five watercolours of places in this atlas, printed as
              A6 cards you can post or keep.
            </p>
            {onSale ? (
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <p className="heading-display text-4xl text-foreground">{postcardSet.price}</p>
                <a
                  href={postcardSet.buyUrl}
                  className="rounded-full bg-accent-deep px-7 py-3 text-note transition-colors hover:bg-foreground"
                >
                  Buy the set
                </a>
              </div>
            ) : (
              <p className="font-hand mt-8 text-3xl text-accent-deep">On sale in March 2027</p>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-kraft/40 py-16 md:py-20">
        <div className="container-narrow grid gap-14 md:grid-cols-2 md:gap-20">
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

          <div>
            <h2 className="heading-display text-3xl text-foreground md:text-4xl">
              Later in the shop
            </h2>
            <dl className="mt-4">
              {LATER.map((item) => (
                <div key={item.title} className="border-b border-accent/25 py-3 last:border-0">
                  <dt className="font-hand text-xl text-accent-deep">{item.title}</dt>
                  <dd className="text-sm leading-relaxed text-muted">{item.note}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <EmailSignup />
    </div>
  );
}
