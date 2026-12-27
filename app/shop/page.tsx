import type { Metadata } from "next";
import { getProducts } from "@/data/products";
import { ShopPageClient } from "@/components/shop/ShopPageClient";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "A set of five watercolour postcards from the Cartivelle travel journal, on sale in March 2027.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  const products = getProducts();

  return <ShopPageClient products={products} />;
}
