/**
 * Off: the page has no prices and collects interest through the form below. On: it shows
 * prices and takes requests by email. Turn it on only once the site is on a Vercel plan
 * that allows selling (the free Hobby plan doesn't).
 */
export const COMMISSIONS_OPEN: boolean = false;

/** The Tally form's id: the last part of its share link, https://tally.so/r/<id>. */
export const INTEREST_FORM_ID: string = "1WM9Dg";

export type CommissionKind = "postcard" | "place" | "map";

export interface CommissionPackage {
  kind: CommissionKind;
  title: string;
  note: string;
  /** Starting prices, shown as "A5 from S$120". */
  prices: { size: string; from: string }[];
  /** Button text, which is also the subject of the email it opens. */
  ask: string;
}

export const commissionPackages: CommissionPackage[] = [
  {
    kind: "postcard",
    title: "A postcard of your trip",
    note: "Send me a photo you took and I'll paint it, postcard-sized.",
    prices: [{ size: "A6", from: "S$65" }],
    ask: "Ask about a postcard",
  },
  {
    kind: "place",
    title: "A home or special place",
    note: "The house you grew up in, a favourite café, the place you got married.",
    prices: [
      { size: "A5", from: "S$120" },
      { size: "A4", from: "S$180" },
    ],
    ask: "Ask about a place",
  },
  {
    kind: "map",
    title: "A map of your trip or wedding",
    note: "Up to five places on one painted map, joined by the route between them.",
    prices: [{ size: "A4", from: "S$350" }],
    ask: "Ask about a map",
  },
];

export const commissionSteps = [
  { title: "Tell me about the place", note: "Send photos, the size you'd like and when you need it." },
  { title: "Agree the price and date", note: "I'll reply with both. There's nothing to pay before that." },
  { title: "See a pencil sketch", note: "Ask for changes at this stage, before any paint goes on." },
  { title: "Get your painting", note: "I'll email you a large, high-quality file of it. The paper original stays with me." },
];
