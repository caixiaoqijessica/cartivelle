"use client";

import { useSyncExternalStore } from "react";

// Kept in two parts and joined only in the browser, so the address never sits whole in
// the page's HTML, where simple spam bots look for it.
const USER = "jessica2013jy36";
const DOMAIN = "gmail.com";

const noop = () => () => {};

/** The contact address once the page is running in a browser; "" in the server HTML. */
export function useContactEmail(): string {
  return useSyncExternalStore(
    noop,
    () => `${USER}@${DOMAIN}`,
    () => "",
  );
}

const COMMISSION_SUBJECT = "Commission request";
const COMMISSION_BODY = [
  "Hi Jessica,",
  "",
  "I'd like to commission a painting.",
  "",
  "Place or building:",
  "Size (postcard, A5 or A4):",
  "Deadline:",
  "Budget:",
  "Anything else:",
  "",
].join("\n");

/** A mailto link that opens an email with the commission questions filled in. */
export function commissionMailto(email: string, about?: string): string {
  const subject = about ? `${COMMISSION_SUBJECT}: ${about}` : COMMISSION_SUBJECT;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(COMMISSION_BODY)}`;
}
