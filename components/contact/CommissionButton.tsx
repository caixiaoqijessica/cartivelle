"use client";

import { commissionMailto, useContactEmail } from "@/lib/contact";
import { cn } from "@/lib/utils";

/** Opens an email with the commission questions (place, size, deadline, budget) filled in. */
export function CommissionButton({ className }: { className?: string }) {
  const email = useContactEmail();

  return (
    <a
      href={email ? commissionMailto(email) : "/about#connect"}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-accent px-6 py-3 text-sm tracking-wide text-foreground transition-colors hover:bg-accent/10",
        className,
      )}
    >
      Request a commission <span aria-hidden>&rarr;</span>
    </a>
  );
}
