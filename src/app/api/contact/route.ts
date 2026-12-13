import { NextResponse } from "next/server";
import { createInquiry } from "@/lib/cms/repository";
import { contactSchema } from "@/lib/cms/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const inquiry = await createInquiry(parsed.data);

    // Optional Resend notification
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
            subject: `[Dominik Kisiel] Nowe zapytanie: ${parsed.data.intent}`,
            text: `${parsed.data.sender_name} <${parsed.data.sender_email}>\n${parsed.data.project_name}\n${parsed.data.city_date}\n\n${parsed.data.message}`,
          }),
        });
      } catch {
        /* non-blocking */
      }
    }

    return NextResponse.json({ ok: true, inquiry });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
