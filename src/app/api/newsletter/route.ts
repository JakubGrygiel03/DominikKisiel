import { NextResponse } from "next/server";
import { subscribeNewsletter } from "@/lib/cms/repository";
import { newsletterSchema } from "@/lib/cms/schemas";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from "@/lib/security/rate-limit";

const NEWSLETTER_WINDOW_MS = 15 * 60 * 1000;
const NEWSLETTER_MAX = 5;

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(`newsletter:${ip}`, NEWSLETTER_MAX, NEWSLETTER_WINDOW_MS)) {
      return rateLimitResponse();
    }

    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    // Honeypot: silent success without storing the address.
    if (parsed.data.website.trim()) {
      return NextResponse.json({ ok: true });
    }

    const subscriberData = {
      email: parsed.data.email,
      lang: parsed.data.lang,
      source: parsed.data.source,
    };
    await subscribeNewsletter(subscriberData);
    // Always neutral — do not reveal whether the email already existed.
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
