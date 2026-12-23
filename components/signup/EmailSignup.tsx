"use client";

import { useId, useState } from "react";
import { isValidEmail, SIGNUP_ENABLED } from "@/lib/signup";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "done" | "error";

interface EmailSignupProps {
  /** "card": a paper note on city pages. "footer": one compact line on the dark footer. */
  variant?: "card" | "footer";
}

/** Newsletter sign-up that gives a free printable postcard. Hidden until the sign-up is switched on. */
export function EmailSignup({ variant = "card" }: EmailSignupProps) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  if (!SIGNUP_ENABLED) return null;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!isValidEmail(value)) {
      setStatus("error");
      setMessage("That email address doesn't look right.");
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      setMessage("Thank you. Check your inbox for the postcard.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Sorry, that didn't go through. Please try again later.");
    }
  }

  const dark = variant === "footer";

  const form = (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "sending"}
          className={cn(
            "min-w-0 flex-1 rounded-full border px-5 py-2.5 text-sm outline-none transition-colors focus-visible:border-accent",
            dark
              ? "border-ink-line bg-ink-soft text-chalk placeholder:text-chalk-muted"
              : "border-border bg-background text-foreground placeholder:text-muted-light",
          )}
        />
        {/* Honeypot: hidden from people, filled by bots. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={cn(
            "rounded-full border border-accent px-5 py-2.5 text-sm tracking-wide transition-colors disabled:opacity-60",
            dark ? "text-chalk hover:bg-accent/20" : "text-foreground hover:bg-accent/10",
          )}
        >
          {status === "sending" ? "Sending…" : "Send me the postcard"}
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={cn(
          "min-h-5 text-xs",
          status === "error" ? "text-accent-deep" : dark ? "text-chalk-muted" : "text-muted",
          dark && status === "error" && "text-accent-light",
        )}
      >
        {message || "One letter a month with the newest painting. Unsubscribe any time."}
      </p>
    </form>
  );

  if (dark) {
    return (
      <div className="w-full max-w-md">
        <p className="font-hand text-2xl text-chalk">a free printable postcard</p>
        <div className="mt-3">{form}</div>
      </div>
    );
  }

  return (
    <section aria-label="Newsletter" className="pb-12 md:pb-16">
      <div className="container-narrow">
        <div className="relative mx-auto max-w-2xl -rotate-[0.6deg] border border-border bg-note p-6 shadow-sm md:p-8">
          <p className="font-hand -rotate-1 text-2xl text-accent-deep">a postcard for you</p>
          <h2 className="heading-display mt-1 text-3xl text-foreground md:text-4xl">
            Get a free printable postcard
          </h2>
          <p className="mt-2 mb-5 text-sm leading-relaxed text-muted">
            Join the monthly letter and I&rsquo;ll send you one of my watercolour postcards to
            print at home.
          </p>
          {form}
        </div>
      </div>
    </section>
  );
}
