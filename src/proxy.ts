import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { DEMO_SESSION_COOKIE, verifyDemoSessionTokenEdge } from "@/lib/cms/demo-session-edge";
import { isAllowedAdminEmail, isSupabaseConfigured } from "@/lib/cms/env";

const ADMIN_LOGIN = "/admin/logowanie";

function isProtectedAdminPath(pathname: string): boolean {
  return pathname.startsWith("/admin") && !pathname.startsWith(ADMIN_LOGIN);
}

function isProtectedCmsApi(pathname: string): boolean {
  if (!pathname.startsWith("/api/cms")) return false;
  if (pathname.startsWith("/api/cms/auth/login")) return false;
  return true;
}

function denyAccess(request: NextRequest, pathname: string) {
  if (isProtectedAdminPath(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = ADMIN_LOGIN;
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isProtectedAdminPath(pathname) && !isProtectedCmsApi(pathname)) {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });

  if (isSupabaseConfigured()) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options),
            );
          },
        },
      },
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user && isAllowedAdminEmail(user.email)) {
      return response;
    }

    return denyAccess(request, pathname);
  }

  if (process.env.NODE_ENV === "production") {
    return denyAccess(request, pathname);
  }

  const demoToken = request.cookies.get(DEMO_SESSION_COOKIE)?.value;
  if (await verifyDemoSessionTokenEdge(demoToken)) {
    return response;
  }

  return denyAccess(request, pathname);
}

export const config = {
  matcher: ["/admin/:path*", "/api/cms/:path*"],
};
