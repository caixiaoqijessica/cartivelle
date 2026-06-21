import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { CartShell } from "@/components/layout/CartShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Cartivelle — Travel Art Portfolio",
    template: "%s | Cartivelle",
  },
  description:
    "A digital atlas of travels through watercolor postcards and travel photography — and a shop of travel-ready painting essentials.",
  openGraph: {
    title: "Cartivelle — Travel Art Portfolio",
    description:
      "A digital atlas of travels through watercolor postcards, travel photography, and curated art supplies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${cormorant.variable} min-h-dvh antialiased`}
      >
        <CartShell>{children}</CartShell>
      </body>
    </html>
  );
}
