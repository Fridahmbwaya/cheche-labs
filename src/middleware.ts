import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

// Preserve the existing Aspectus-vs-Cheche demo routing while refreshing sessions
// only for the new private Foundations route and its progress API.
export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (pathname === "/" || pathname === "/login" || pathname.startsWith("/login/") ||
      pathname === "/learn" || pathname.startsWith("/learn/") ||
      pathname === "/hr" || pathname.startsWith("/hr/")) {
    return NextResponse.redirect(new URL("/preview/aspectus-welcome.html", request.url));
  }

  const isFoundations = pathname === "/aspectus/account" || pathname.startsWith("/aspectus/account/") ||
    pathname === "/aspectus/foundations" ||
    pathname.startsWith("/aspectus/foundations/") ||
    pathname.startsWith("/api/aspectus/foundations/");
  if (!isFoundations) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          response.headers.set("Cache-Control", "private, no-store");
        }
      }
    }
  );

  // Refresh the authenticated cookie if necessary; the page/API still enforce
  // the email allowlist and active company profile independently.
  try { await supabase.auth.getUser(); } catch { /* Page and API deny missing auth. */ }
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: [
    "/", "/login/:path*", "/learn/:path*", "/hr/:path*",
    "/aspectus/foundations/:path*", "/api/aspectus/foundations/:path*",
    "/aspectus/account/:path*"
  ]
};
