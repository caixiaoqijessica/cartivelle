"use client";

import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

export function CartButton({ className }: { className?: string }) {
  const { itemCount, openCart } = useCart();

  // Hidden while the shop has nothing for sale.
  if (products.length === 0) return null;

  return (
    <button
      type="button"
      onClick={openCart}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:text-accent",
        className
      )}
      aria-label={`Open cart${itemCount > 0 ? `, ${itemCount} items` : ""}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
      {itemCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent-deep px-1 text-[11px] font-medium text-background">
          {itemCount > 9 ? "9+" : itemCount}
        </span>
      )}
    </button>
  );
}
