import type { Metadata } from "next";
import { getProducts } from "@/data/products";
import { ShopPageClient } from "@/components/shop/ShopPageClient";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Watercolour postcard sets, cards and prints from the Cartivelle travel journal, opening March 2027.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  const products = getProducts();

  return <ShopPageClient products={products} />;
}
