import Link from "next/link";
import { StampIcon } from "@/components/ui/StampIcons";
import { EmailSignup } from "@/components/signup/EmailSignup";

const links = [
  { href: "/gallery", label: "Gallery" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-chalk">
      <div className="container-narrow flex justify-center pt-12 empty:hidden md:justify-start">
        <EmailSignup variant="footer" />
      </div>
      <div className="container-narrow flex flex-col items-center gap-8 pt-12 pb-10 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <p className="font-hand flex items-center gap-2 text-3xl">
            <span className="h-8 w-8 -rotate-12 text-accent">
              <StampIcon name="plane" />
            </span>
            wish you were here
          </p>
          {/* The year is built into the page, so it can lag behind the visitor's in January. */}
          <p suppressHydrationWarning className="label-mono text-center text-chalk-muted md:text-left">
            &copy; {new Date().getFullYear()} Cartivelle &middot; Artwork by Jessica
            &middot; Photo credits on each city page
          </p>
        </div>

        <nav aria-label="Footer" className="flex gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-hand text-xl text-chalk-muted transition-colors hover:text-accent-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
