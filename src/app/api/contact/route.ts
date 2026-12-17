import { NextResponse } from "next/server";
import { createInquiry } from "@/lib/cms/repository";
import { contactSchema } from "@/lib/cms/schemas";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from "@/lib/security/rate-limit";

const CONTACT_WINDOW_MS = 15 * 60 * 1000;
const CONTACT_MAX = 5;

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(`contact:${ip}`, CONTACT_MAX, CONTACT_WINDOW_MS)) {
      return rateLimitResponse();
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    // Honeypot: bots that fill hidden "website" field get a silent success.
    if (parsed.data.website.trim()) {
      return NextResponse.json({ ok: true });
    }

    const inquiryData = {
      intent: parsed.data.intent,
      sender_name: parsed.data.sender_name,
      sender_email: parsed.data.sender_email,
      project_name: parsed.data.project_name,
      city_date: parsed.data.city_date,
      message: parsed.data.message,
    };
    await createInquiry(inquiryData);

    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
            to: process.env.CONTACT_TO_EMAIL,
            subject: `[Dominik Kisiel] Nowe zapytanie: ${inquiryData.intent}`,
            text: `${inquiryData.sender_name} <${inquiryData.sender_email}>\n${inquiryData.project_name}\n${inquiryData.city_date}\n\n${inquiryData.message}`,
          }),
        });
      } catch {
        /* non-blocking */
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
