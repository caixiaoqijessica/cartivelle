"use client";

import Link from "next/link";
import { useCityTransition } from "@/components/transition/PageTransitionProvider";

interface TransitionLinkProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Link>, "href"> {
  slug: string;
  /** City name shown on the transition sheet. */
  label?: string;
}

/**
 * Link to a city page that plays the paper-plane transition. New-tab and
 * modified clicks behave like a normal link.
 */
export function TransitionLink({
  slug,
  label,
  onClick,
  ...rest
}: TransitionLinkProps) {
  const { openCity } = useCityTransition();

  return (
    <Link
      {...rest}
      href={`/city/${slug}`}
      onClick={(e) => {
        onClick?.(e);
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        e.preventDefault();
        openCity(slug, label);
      }}
    />
  );
}
