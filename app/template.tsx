"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

/**
 * Quick fade for ordinary pages. The home page (welcome intro) and city pages
 * (paper-plane transition) bring their own entrances, and a transformed <main>
 * would trap their fixed-position layers, so they render without it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ownEntrance = pathname === "/" || pathname.startsWith("/city/");

  if (ownEntrance) return <main>{children}</main>;

  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease }}
    >
      {children}
    </motion.main>
  );
}
