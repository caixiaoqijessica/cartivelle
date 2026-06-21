"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { CheckoutForm } from "@/components/shop/CheckoutForm";
import { OrderSummary } from "@/components/shop/OrderSummary";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/motion";

export function CheckoutPageClient() {
  const { items } = useCart();
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-[50vh] pt-16" />;
  }

  if (orderNumber) {
    return (
      <div className="pt-16">
        <section className="section-padding">
          <div className="container-narrow max-w-lg text-center">
            <motion.div {...fadeInUp}>
              <SectionHeading
                title="Thank you"
                subtitle="Your order is confirmed"
                align="center"
              />
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Order <span className="font-medium text-foreground">{orderNumber}</span>{" "}
                has been received. This is a prototype — no payment was processed
                and no email will be sent.
              </p>
              <Link
                href="/shop"
                className="mt-8 inline-block rounded-full border border-accent px-6 py-3 text-sm tracking-wide transition-colors hover:bg-accent/10"
              >
                Back to shop
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-16">
        <section className="section-padding">
          <div className="container-narrow max-w-lg text-center">
            <motion.div {...fadeInUp}>
              <SectionHeading
                title="Checkout"
                subtitle="Your cart is empty"
                align="center"
              />
              <p className="mt-4 text-sm text-muted">
                Add something from the shop before checking out.
              </p>
              <Link
                href="/shop"
                className="mt-8 inline-block rounded-full border border-accent px-6 py-3 text-sm tracking-wide transition-colors hover:bg-accent/10"
              >
                Browse the shop
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <section className="section-padding">
        <div className="container-narrow">
          <motion.div {...fadeInUp} className="mb-10">
            <SectionHeading title="Checkout" subtitle="Almost there" align="center" />
          </motion.div>

          <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-3">
              <h2 className="heading-display mb-6 text-xl">Shipping details</h2>
              <CheckoutForm onOrderPlaced={setOrderNumber} />
            </div>
            <div className="lg:col-span-2">
              <OrderSummary items={items} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
