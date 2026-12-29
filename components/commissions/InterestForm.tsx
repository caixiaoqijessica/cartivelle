"use client";

import Script from "next/script";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

/** A Tally form, which stores the answers and emails Jessica. Its id is the end of its share link. */
export function InterestForm({ formId }: { formId: string }) {
  return (
    <>
      <iframe
        data-tally-src={`https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
        loading="lazy"
        width="100%"
        height="600"
        title="Tell Jessica what you'd like painted"
        className="w-full border-0"
      />
      {/* onReady also runs when a visitor comes back to this page, unlike onLoad. */}
      <Script src="https://tally.so/widgets/embed.js" onReady={() => window.Tally?.loadEmbeds()} />
      <p className="mt-6 text-sm text-muted">
        Form not showing?{" "}
        <a
          href={`https://tally.so/r/${formId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-deep underline underline-offset-4"
        >
          Open it in a new tab
        </a>
      </p>
    </>
  );
}
