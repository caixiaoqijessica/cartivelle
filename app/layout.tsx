import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  Cormorant_Garamond,
  DM_Mono,
  Gochi_Hand,
  Inter,
  Parisienne,
} from "next/font/google";
import { CartShell } from "@/components/layout/CartShell";
import { WELCOME_SEEN_KEY } from "@/lib/welcome";
import { SITE_NAME, SITE_URL } from "@/lib/site";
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

// Hand-lettered accents (nav, kickers, notes), like handwritten labels in a notebook.
const gochi = Gochi_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gochi",
  display: "swap",
});

// Small mono labels (dates, coordinates, stamp captions).
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

// Elegant pen script, used sparingly: the welcome line and signatures.
const parisienne = Parisienne({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-parisienne",
  display: "swap",
});

// Runs before paint so a reload in the same session never flashes the intro.
const welcomeSeenScript = `try{if(sessionStorage.getItem("${WELCOME_SEEN_KEY}"))document.documentElement.dataset.welcomeSeen="1"}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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
    siteName: SITE_NAME,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: welcomeSeenScript }} />
      </head>
      <body
        className={`${inter.variable} ${cormorant.variable} ${gochi.variable} ${dmMono.variable} ${parisienne.variable} min-h-dvh antialiased`}
      >
        <CartShell>{children}</CartShell>
        {/* Cookie-free page views; collects nothing until Web Analytics is on in the Vercel project. */}
        <Analytics />
      </body>
    </html>
  );
}
