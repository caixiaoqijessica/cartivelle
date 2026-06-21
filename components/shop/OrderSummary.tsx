import { products } from "@/data/products";
import { formatPrice, resolveCartItems } from "@/lib/cart";
import type { CartItem } from "@/lib/types";

interface OrderSummaryProps {
  items: CartItem[];
}

export function OrderSummary({ items }: OrderSummaryProps) {
  const lines = resolveCartItems(products, items);
  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);

  if (lines.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-border bg-surface/50 p-6 md:p-8">
      <h2 className="heading-display mb-6 text-xl">Order summary</h2>

      <ul className="space-y-4 border-b border-border pb-6">
        {lines.map(({ product, quantity, lineTotal }) => (
          <li
            key={product.id}
            className="flex items-start justify-between gap-4 text-sm"
          >
            <div>
              <p className="text-foreground">{product.name}</p>
              <p className="mt-0.5 text-muted">Qty {quantity}</p>
            </div>
            <p className="shrink-0 text-foreground">
              {formatPrice(lineTotal)}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm text-muted">Total</span>
        <span className="heading-display text-lg">{formatPrice(total)}</span>
      </div>
    </div>
  );
}
