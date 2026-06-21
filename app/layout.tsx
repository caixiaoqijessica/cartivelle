import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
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
    default: "Wander & Wash — Travel Art Portfolio",
    template: "%s | Wander & Wash",
  },
  description:
    "A digital atlas of travels through watercolor postcards and travel photography across the UK, Ireland, and Europe.",
  openGraph: {
    title: "Wander & Wash — Travel Art Portfolio",
    description:
      "A digital atlas of travels through watercolor postcards and travel photography.",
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
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
