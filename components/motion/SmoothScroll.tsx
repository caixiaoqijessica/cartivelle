"use client";

import "lenis/dist/lenis.css";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

/** Jump to the top on every client-side navigation so Lenis and the page agree. */
function ScrollReset() {
  const lenis = useLenis();
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname, lenis]);

  return null;
}

/**
 * Site-wide inertia scrolling (the landonorris.com feel). Lenis itself honours
 * prefers-reduced-motion, so the tree never changes shape between modes.
 * Nested scrollers (cart drawer, lightbox) keep native scrolling.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        allowNestedScroll: true,
        respectReducedMotion: true,
      }}
    >
      <ScrollReset />
      {children}
    </ReactLenis>
  );
}
