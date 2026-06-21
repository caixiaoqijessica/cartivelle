import type { CartItem, Product, ResolvedCartLine } from "@/lib/types";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getLineTotal(product: Product, quantity: number): number {
  return product.price * quantity;
}

export function resolveCartItems(
  products: Product[],
  items: CartItem[]
): ResolvedCartLine[] {
  return items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product || item.quantity <= 0) return null;
      return {
        product,
        quantity: item.quantity,
        lineTotal: getLineTotal(product, item.quantity),
      };
    })
    .filter((line): line is ResolvedCartLine => line !== null);
}

export function getCartTotal(
  products: Product[],
  items: CartItem[]
): number {
  return resolveCartItems(products, items).reduce(
    (sum, line) => sum + line.lineTotal,
    0
  );
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
