import type { Metadata } from "next";
import { getProducts } from "@/data/products";
import { ShopPageClient } from "@/components/shop/ShopPageClient";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Travel-ready watercolour essentials from Cartivelle — sets, palettes, and tools for painted journeys.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  const products = getProducts();

  return <ShopPageClient products={products} />;
}
