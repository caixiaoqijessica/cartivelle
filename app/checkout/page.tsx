import type { Metadata } from "next";
import { CheckoutPageClient } from "@/components/shop/CheckoutPageClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Cartivelle order.",
};

export default function CheckoutPage() {
  return <CheckoutPageClient />;
}
