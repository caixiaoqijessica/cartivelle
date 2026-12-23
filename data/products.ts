import type { Product, ProductCategory } from "@/lib/types";

// The shop's own postcards, cards, prints and downloads go here. The two placeholder
// supply products were removed on 23 Dec 2026; the shop shows "Opening March 2027" while
// this list is empty.
export const products: Product[] = [];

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
