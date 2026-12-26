import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckoutPageClient } from "@/components/shop/CheckoutPageClient";
import { CHECKOUT_OPEN } from "@/lib/checkout";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Cartivelle order.",
};

export default function CheckoutPage() {
  if (!CHECKOUT_OPEN) redirect("/shop");

  return <CheckoutPageClient />;
}
