import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { nextAspectusDestination } from "@/lib/aspectus-onboarding";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store, max-age=0" };
const message = "The username/email or password is incorrect.";

export async function POST(request: NextRequest) {
  const type = request.headers.get("content-type") ?? "";
  if (!type.includes("application/json")) return NextResponse.json({ error: "Expected a JSON request." }, { status: 415, headers });
  let input: { login?: unknown; password?: unknown };
  try { input = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400, headers }); }
  const login = typeof input.login === "string" ? input.login.trim().toLowerCase() : "";
  const password = typeof input.password === "string" ? input.password : "";
  if (login.length < 3 || login.length > 254 || password.length < 1 || password.length > 200) {
    return NextResponse.json({ error: message }, { status: 401, headers });
  }

  const db = createClient();
  let email = login;
  if (!login.includes("@")) {
    if (!/^[a-z][a-z0-9._-]{2,23}$/.test(login)) {
      return NextResponse.json({ error: message }, { status: 401, headers });
    }
    const lookupSecret = process.env.ASPECTUS_LOGIN_LOOKUP_SECRET;
    if (!lookupSecret) return NextResponse.json({ error: "Username login is not configured." }, { status: 503, headers });
    const { data, error } = await db.rpc("aspectus_login_email_for_username", {
      p_username: login, p_lookup_secret: lookupSecret
    });
    if (error) return NextResponse.json({ error: "Sign-in service is temporarily unavailable." }, { status: 503, headers });
    if (typeof data !== "string" || !data) return NextResponse.json({ error: message }, { status: 401, headers });
    email = data;
  }

  const { data: session, error } = await db.auth.signInWithPassword({ email, password });
  if (error || !session.user) return NextResponse.json({ error: message }, { status: 401, headers });
  if (!session.user.email_confirmed_at) {
    await db.auth.signOut();
    return NextResponse.json({ error: "Please verify your email address before signing in." }, { status: 403, headers });
  }
  let { data: profile } = await db.from("users")
    .select("id,is_active").eq("id",session.user.id).maybeSingle();
  if (!profile) {
    // Existing Aspectus invitation flow; only confirmed, pre-invited users can claim.
    const { data: claimed } = await db.rpc("aspectus_claim_pending_account");
    if (claimed) {
      const attempt = await db.from("users").select("id,is_active").eq("id",session.user.id).maybeSingle();
      profile = attempt.data;
    }
  }
  if (!profile?.is_active) {
    await db.auth.signOut();
    return NextResponse.json({ error: "This email has not been invited to an active Aspectus account." }, { status: 403, headers });
  }
  // Password sign-in must follow the same onboarding rule as magic links.
  // The user is never sent to the dashboard while setup remains incomplete.
  const [usernameResult, passwordResult] = await Promise.all([
    db.from("aspectus_usernames").select("username").eq("user_id",session.user.id).maybeSingle(),
    db.from("aspectus_password_setup").select("completed_at").eq("user_id",session.user.id).maybeSingle()
  ]);
  const next = nextAspectusDestination({
    hasUsername: !!usernameResult.data?.username && !usernameResult.error,
    hasFirstPassword: !!passwordResult.data?.completed_at && !passwordResult.error
  });
  // Cookies are set by the Supabase SSR server client's Route Handler cookie adapter.
  return NextResponse.json({ success: true, next }, { headers });
}
