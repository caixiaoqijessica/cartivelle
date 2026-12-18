"use client";

import { CartProvider } from "@/context/CartContext";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StampRails } from "@/components/layout/StampRails";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageTransitionProvider } from "@/components/transition/PageTransitionProvider";

export function CartShell({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <PageTransitionProvider>
        <CartProvider>
          <Header />
          <StampRails />
          {/* Charcoal desk with a cream graph-paper sheet; stamps run down both sides on wide screens. */}
          <div className="xl:px-[104px]">
            <div className="paper-grid paper-grain relative min-h-dvh">
              {children}
            </div>
            <div
              aria-hidden
              className="paper-grid torn-bottom h-4 w-full -translate-y-px"
            />
          </div>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </PageTransitionProvider>
    </SmoothScroll>
  );
}
