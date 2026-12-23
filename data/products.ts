import type { Product, ProductCategory } from "@/lib/types";

export const products: Product[] = [
  {
    id: "watercolour-travel-set",
    name: "Watercolour Travel Set",
    description:
      "Everything for painting on the road — a lay-flat notebook, travel brush, wooden paint case, and clip. Curated for plein air and postcard-sized work.",
    price: 50,
    category: "sets",
    image: "https://picsum.photos/seed/cartivelle-travel-set/800/1000",
    tags: ["notebook", "brush", "case", "clip", "travel"],
    citySlug: "paris",
  },
  {
    id: "watercolour-palette",
    name: "Watercolour Palette",
    description:
      "A compact palette of artist-grade pigments — warm ochres, ultramarine, and soft greys for cityscapes and travel journals.",
    price: 20,
    category: "palettes",
    image: "https://picsum.photos/seed/cartivelle-palette/800/800",
    tags: ["essentials", "pigments"],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProducts(): Product[] {
  return products;
}

/** Categories that are the artist's own paintings, not supplies. */
export const ART_CATEGORIES: readonly ProductCategory[] = ["postcards", "cards", "prints", "downloads"];

/** Postcards, cards, prints and downloads painted in one city (empty until real ones are listed). */
export function getArtProductsForCity(citySlug: string): Product[] {
  return products.filter(
    (p) => p.citySlug === citySlug && ART_CATEGORIES.includes(p.category),
  );
}
