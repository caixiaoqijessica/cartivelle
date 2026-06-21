import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center px-6 pt-16 text-center">
      <p className="text-sm tracking-widest text-muted uppercase">404</p>
      <h1 className="heading-display mt-4 text-4xl text-foreground md:text-5xl">
        This destination doesn&apos;t exist
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The city you&apos;re looking for isn&apos;t on the map yet. Return to the
        atlas to continue exploring.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-border px-6 py-2.5 text-sm tracking-wide text-foreground transition-all duration-300 hover:border-accent hover:text-accent"
      >
        Back to Atlas
      </Link>
    </div>
  );
}
