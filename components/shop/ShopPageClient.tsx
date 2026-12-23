"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stamp, type StampIconName } from "@/components/ui/StampIcons";
import { CommissionButton } from "@/components/contact/CommissionButton";
import { EmailSignup } from "@/components/signup/EmailSignup";
import { fadeInUp } from "@/lib/motion";

interface ShopPageClientProps {
  products: Product[];
}

/** What the shop will sell when it opens. */
const COMING: { icon: StampIconName; title: string; note: string }[] = [
  { icon: "plane", title: "Postcard sets", note: "Painted on the trips in this atlas, starting with the UK" },
  { icon: "brush", title: "Greeting cards", note: "Blank inside, for writing to someone far away" },
  { icon: "mountain", title: "Prints", note: "Favourite places, printed large enough to frame" },
  { icon: "palette", title: "Printable postcards", note: "Download, print at home and post" },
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

  return (
    <div className="pt-16">
      <section className="section-padding">
        <div className="container-narrow">
          <motion.div {...fadeInUp}>
            <SectionHeading title="Shop" subtitle="Opening March 2027" align="center" />
          </motion.div>

          <motion.p
            {...fadeInUp}
            className="mx-auto mb-12 max-w-2xl text-center text-sm leading-relaxed text-muted md:text-base"
          >
            The first postcard sets are still on the drawing board. They&rsquo;ll go on sale here in
            March 2027, painted from the places in this atlas.
          </motion.p>

          <motion.ul
            {...fadeInUp}
            className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {COMING.map((item, i) => (
              <li
                key={item.title}
                className="flex flex-col items-center border border-border bg-note px-5 pt-6 pb-7 text-center shadow-sm"
                style={{ rotate: `${i % 2 === 0 ? -0.8 : 0.8}deg` }}
              >
                <Stamp name={item.icon} className="w-16 text-accent" />
                <h2 className="heading-display mt-4 text-2xl text-foreground">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.note}</p>
              </li>
            ))}
          </motion.ul>

          <motion.div {...fadeInUp} className="mt-16 flex flex-col items-center gap-4 text-center">
            <p className="font-hand text-2xl text-accent-deep">can&rsquo;t wait until March?</p>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Commissions are open: a home, a café, a wedding venue or a city that matters to you.
            </p>
            <CommissionButton />
            <Link
              href="/gallery"
              className="font-hand mt-2 text-xl text-muted transition-colors hover:text-accent"
            >
              or wander the gallery &rarr;
            </Link>
          </motion.div>
        </div>
      </section>

      <EmailSignup />
    </div>
  );
}
