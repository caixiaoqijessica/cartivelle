"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { formatPrice, resolveCartItems } from "@/lib/cart";
import { ease } from "@/lib/motion";

export function CartDrawer() {
  const {
    items,
    isOpen,
    total,
    closeCart,
    removeItem,
    updateQuantity,
  } = useCart();

  const lines = resolveCartItems(products, items);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-background/40 backdrop-blur-sm"
            onClick={closeCart}
            aria-label="Close cart"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease }}
            className="fixed top-0 right-0 z-[60] flex h-full w-full max-w-md flex-col border-l border-border bg-background shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="heading-display text-xl">Your cart</h2>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-8 w-8 items-center justify-center text-muted transition-colors hover:text-foreground"
                aria-label="Close cart"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="text-sm text-muted">Your cart is empty.</p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="rounded-full border border-accent px-5 py-2.5 text-sm tracking-wide transition-colors hover:bg-accent/10"
                >
                  Browse the shop
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto px-6 py-4">
                  {lines.map(({ product, quantity, lineTotal }) => (
                    <li
                      key={product.id}
                      className="flex gap-4 border-b border-border py-4 last:border-b-0"
                    >
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium text-foreground">
                            {product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            className="shrink-0 text-xs text-muted transition-colors hover:text-accent"
                            aria-label={`Remove ${product.name}`}
                          >
                            Remove
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-sm transition-colors hover:border-accent"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="w-6 text-center text-sm">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-sm transition-colors hover:border-accent"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <p className="text-sm text-foreground">
                            {formatPrice(lineTotal)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-border px-6 py-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm text-muted">Subtotal</span>
                    <span className="text-sm font-medium">
                      {formatPrice(total)}
                    </span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="mb-3 block w-full rounded-full border border-accent bg-accent/5 py-3 text-center text-sm tracking-wide transition-colors hover:bg-accent/10"
                  >
                    Checkout
                  </Link>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="w-full py-2 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
