import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export async function POST(request: NextRequest) {
  let email = "";
  try {
    const body = await request.json();
    if (typeof body.email === "string") email = body.email.trim().toLowerCase();
  } catch { return NextResponse.json({ allowed: false }, { status: 400 }); }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ allowed: false }, { status: 400 });
  }
  const secret = process.env.ASPECTUS_LOGIN_LOOKUP_SECRET;
  if (!secret) return NextResponse.json({ error: "Account registration is unavailable." }, { status: 503 });
  const db = createClient();
  const { data, error } = await db.rpc("aspectus_invited_email", {
    p_email: email, p_lookup_secret: secret
  });
  if (error) return NextResponse.json({ error: "Account registration is temporarily unavailable." }, { status: 503 });
  return NextResponse.json({ allowed: data === true }, { headers: { "Cache-Control": "no-store" } });
}
