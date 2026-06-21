import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-narrow flex flex-col items-center justify-between gap-4 py-10 md:flex-row">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Cartivelle. All artwork and
          photography original.
        </p>
        <div className="flex gap-6 text-sm">
          <Link
            href="/gallery"
            className="text-muted transition-colors hover:text-accent"
          >
            Gallery
          </Link>
          <Link
            href="/shop"
            className="text-muted transition-colors hover:text-accent"
          >
            Shop
          </Link>
          <Link
            href="/about"
            className="text-muted transition-colors hover:text-accent"
          >
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
