"use client";

import { commissionMailto, useContactEmail } from "@/lib/contact";
import { cn } from "@/lib/utils";

/** Opens an email with the commission questions (place, size, deadline, budget) filled in. */
export function CommissionButton({
  label = "Request a commission",
  subject,
  className,
}: {
  label?: string;
  /** What the email is about, added to its subject line. */
  subject?: string;
  className?: string;
}) {
  const email = useContactEmail();

  return (
    <a
      href={email ? commissionMailto(email, subject) : "/about#connect"}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border border-accent px-6 py-3 text-sm tracking-wide text-foreground transition-colors hover:bg-accent/10",
        className,
      )}
    >
      {label}
    </a>
  );
}
