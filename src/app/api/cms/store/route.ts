import { NextResponse } from "next/server";
import { requireAdminResponse } from "@/lib/cms/api-helpers";
import { getAuthMode } from "@/lib/cms/auth";
import { isSupabaseConfigured } from "@/lib/cms/env";
import { getCmsStore, getUnreadInquiryCount } from "@/lib/cms/repository";

export async function GET() {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  const store = await getCmsStore();
  const unreadInquiries = await getUnreadInquiryCount();
  const authMode = await getAuthMode();

  return NextResponse.json({
    ...store,
    meta: {
      unreadInquiries,
      authMode,
      mode: authMode,
      supabase: isSupabaseConfigured(),
      resend: Boolean(process.env.RESEND_API_KEY),
    },
  });
}