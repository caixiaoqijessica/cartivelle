"use client";

import { usePathname } from "next/navigation";
import { CartProvider } from "@/context/CartContext";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StampRails } from "@/components/layout/StampRails";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageTransitionProvider } from "@/components/transition/PageTransitionProvider";
import { cn } from "@/lib/utils";

export function CartShell({ children }: { children: React.ReactNode }) {
  const nightSheet = usePathname() === "/";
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
            {/* On the home page the sheet is the night sky, so its torn edge is too. */}
            <div
              aria-hidden
              className={cn(
                "torn-bottom h-4 w-full -translate-y-px",
                nightSheet ? "bg-[#15171f]" : "paper-grid",
              )}
            />
          </div>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </PageTransitionProvider>
    </SmoothScroll>
  );
}
