"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";
import { StampIcon } from "@/components/ui/StampIcons";
import { WavyUnderline } from "@/components/ui/WavyUnderline";
import { ScrollProgressPlane } from "@/components/motion/ScrollProgressPlane";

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
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "font-hand relative px-0.5 text-xl transition-colors duration-300",
        isActive
          ? "text-chalk"
          : "text-chalk-muted hover:text-chalk"
      )}
    >
      {label}
      {isActive && (
        <motion.span
          layoutId="nav-underline"
          className="absolute -bottom-2 left-0 w-full"
          transition={{ duration: 0.3, ease }}
        >
          <WavyUnderline />
        </motion.span>
      )}
    </Link>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-ink-line bg-ink/95 backdrop-blur-md">
      <div className="container-narrow flex h-16 items-center justify-between">
        <Link
          href="/"
          className="group font-hand flex items-center gap-2 text-2xl text-chalk transition-opacity hover:opacity-80 md:text-3xl"
        >
          <span className="h-7 w-7 text-accent transition-transform duration-500 group-hover:rotate-45">
            <StampIcon name="compass" />
          </span>
          Cartivelle
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <nav className="flex items-center gap-9" aria-label="Main">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
          <CartButton className="text-chalk hover:text-accent-light" />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <CartButton className="text-chalk hover:text-accent-light" />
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
                  "absolute left-0 h-px w-full bg-chalk transition-all duration-300",
                  menuOpen ? "top-1.5 rotate-45" : "top-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-chalk transition-all duration-300",
                  menuOpen ? "opacity-0" : "top-1.5"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-chalk transition-all duration-300",
                  menuOpen ? "top-1.5 -rotate-45" : "top-3"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <ScrollProgressPlane />

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden border-t border-ink-line bg-ink md:hidden"
            aria-label="Mobile"
          >
            <div className="container-narrow flex flex-col gap-6 py-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-hand text-3xl text-chalk"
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
