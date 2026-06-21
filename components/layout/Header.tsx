"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";

import { CartButton } from "@/components/shop/CartButton";

const navLinks = [
  { href: "/", label: "Atlas" },
  { href: "/gallery", label: "Gallery" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const isActive =
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={cn(
        "relative text-sm tracking-wide transition-colors duration-300",
        isActive ? "text-foreground" : "text-muted hover:text-foreground"
      )}
    >
      {label}
      {isActive && (
        <motion.span
          layoutId="nav-underline"
          className="absolute -bottom-1 left-0 h-px w-full bg-accent"
          transition={{ duration: 0.3, ease }}
        />
      )}
    </Link>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-narrow flex h-16 items-center justify-between">
        <Link
          href="/"
          className="heading-display text-xl tracking-tight text-foreground transition-opacity hover:opacity-70 md:text-2xl"
        >
          Cartivelle
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <nav className="flex items-center gap-8" aria-label="Main">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
          <CartButton />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <CartButton />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
          <span className="relative h-3 w-5">
            <span
              className={cn(
                "absolute left-0 h-px w-full bg-foreground transition-all duration-300",
                menuOpen ? "top-1.5 rotate-45" : "top-0"
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-px w-full bg-foreground transition-all duration-300",
                menuOpen ? "opacity-0" : "top-1.5"
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-px w-full bg-foreground transition-all duration-300",
                menuOpen ? "top-1.5 -rotate-45" : "top-3"
              )}
            />
          </span>
        </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden border-t border-border/60 bg-background md:hidden"
            aria-label="Mobile"
          >
            <div className="container-narrow flex flex-col gap-6 py-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="heading-display text-2xl text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
