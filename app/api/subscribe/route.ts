import { NextResponse } from "next/server";
import { isValidEmail } from "@/lib/signup";

/**
 * Adds an email address to the newsletter list.
 *
 * Not connected yet: once an email service is chosen (Kit or MailerLite), its API call
 * goes in `addSubscriber`, with the key kept in a server-only environment variable.
 */
async function addSubscriber(email: string): Promise<"added" | "not_configured"> {
  void email;
  return "not_configured";
}

export async function POST(request: Request) {
  let body: { email?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Bots fill the hidden "website" field; people never see it.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const result = await addSubscriber(email);
  if (result === "not_configured") {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
