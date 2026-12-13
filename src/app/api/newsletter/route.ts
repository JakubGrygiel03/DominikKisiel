import { NextResponse } from "next/server";
import { subscribeNewsletter } from "@/lib/cms/repository";
import { newsletterSchema } from "@/lib/cms/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const result = await subscribeNewsletter(parsed.data);
    if ("exists" in result) {
      return NextResponse.json({ ok: true, exists: true });
    }
    return NextResponse.json({ ok: true, subscriber: result });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
