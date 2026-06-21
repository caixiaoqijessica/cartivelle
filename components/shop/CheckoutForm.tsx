"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { fadeInUp } from "@/lib/motion";

interface CheckoutFormProps {
  onOrderPlaced: (orderNumber: string) => void;
}

export function CheckoutForm({ onOrderPlaced }: CheckoutFormProps) {
  const { clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    const orderNumber = `CVL-${Date.now().toString(36).toUpperCase()}`;
    clearCart();
    onOrderPlaced(orderNumber);
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-shadow focus:ring-2 focus:ring-accent/30";

  return (
    <motion.form
      {...fadeInUp}
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate={false}
    >
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-muted">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="address" className="mb-1.5 block text-sm text-muted">
          Address
        </label>
        <input
          id="address"
          name="address"
          type="text"
          required
          autoComplete="street-address"
          className={inputClass}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="city" className="mb-1.5 block text-sm text-muted">
            City
          </label>
          <input
            id="city"
            name="city"
            type="text"
            required
            autoComplete="address-level2"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="postalCode"
            className="mb-1.5 block text-sm text-muted"
          >
            Postal code
          </label>
          <input
            id="postalCode"
            name="postalCode"
            type="text"
            required
            autoComplete="postal-code"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="country" className="mb-1.5 block text-sm text-muted">
          Country
        </label>
        <input
          id="country"
          name="country"
          type="text"
          required
          autoComplete="country-name"
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full border border-accent bg-accent/5 py-3.5 text-sm tracking-wide transition-colors hover:bg-accent/10 disabled:opacity-50"
      >
        {submitting ? "Placing order…" : "Place order"}
      </button>
    </motion.form>
  );
}
