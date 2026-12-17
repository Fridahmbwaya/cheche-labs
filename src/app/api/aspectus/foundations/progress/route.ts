import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { FOUNDATIONS_COURSE_SLUG, FOUNDATIONS_PASS_MARK, foundationsModules } from "@/lib/aspectus-foundations-course";
import type { FoundationProgress, FoundationModuleProgress } from "@/lib/aspectus-foundations-types";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "private, no-store, max-age=0" };

async function authorize() {
  const db = createClient();
  const { data: auth, error: authError } = await db.auth.getUser();
  const user = auth.user;
  if (authError || !user) return { ok: false as const, status: 401, message: "Please sign in to your Aspectus account.", db };
  if (user.email?.toLowerCase() !== "fridahmunji@gmail.com" || !user.email_confirmed_at) {
    return { ok: false as const, status: 403, message: "This private pilot is not assigned to your account.", db };
  }
  const { data: profile, error: profileError } = await db.from("users")
    .select("id,is_active").eq("id", user.id).maybeSingle();
  if (profileError || !profile?.is_active) {
    return { ok: false as const, status: 403, message: "Your active Aspectus account could not be verified.", db };
  }
  return { ok: true as const, db, user };
}

async function fetchProgress(db: ReturnType<typeof createClient>, userId: string) {
  const { data, error } = await db.from("aspectus_foundations_progress")
    .select("progress").eq("user_id", userId).eq("course_slug", FOUNDATIONS_COURSE_SLUG).maybeSingle();
  if (error) throw error;
  const value = data?.progress;
  return (value && typeof value === "object" && !Array.isArray(value) ? value : {}) as FoundationProgress;
}

export async function GET() {
  const auth = await authorize();
  if (!auth.ok) return NextResponse.json({ error: auth.message }, { status: auth.status, headers: noStore });
  try {
    const progress = await fetchProgress(auth.db, auth.user.id);
    return NextResponse.json({ progress }, { headers: noStore });
  } catch {
    return NextResponse.json({ error: "Learning progress is temporarily unavailable." }, { status: 503, headers: noStore });
  }
}

export async function POST(request: Request) {
  const auth = await authorize();
  if (!auth.ok) return NextResponse.json({ error: auth.message }, { status: auth.status, headers: noStore });
  let body: Record<string, unknown>;
  try {
    const value: unknown = await request.json();
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid body");
    body = value as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400, headers: noStore });
  }
  const moduleId = body.moduleId;
  const action = body.action;
  const mod = foundationsModules.find(m => m.slug === moduleId);
  if (!mod || (action !== "response" && action !== "quiz")) {
    return NextResponse.json({ error: "Unknown module or action." }, { status: 400, headers: noStore });
  }

  try {
    const before = await fetchProgress(auth.db, auth.user.id);
    const previous = before.modules?.[mod.slug] ?? {};
    let current: FoundationModuleProgress = { ...previous };
    let result: Record<string, unknown> = {};

    if (action === "response") {
      const response = typeof body.response === "string" ? body.response.trim() : "";
      const required = mod.slug === "aspectus-business-challenge" ? 100 : 35;
      if (response.length < required || response.length > 4000) {
        return NextResponse.json(
          { error: "Please write a response of at least " + required + " characters (maximum 4,000)." },
          { status: 422, headers: noStore }
        );
      }
      current = { ...current, response };
      result = { saved: true };
    } else {
      if (!current.response || current.response.trim().length < (mod.slug === "aspectus-business-challenge" ? 100 : 35)) {
        return NextResponse.json({ error: "Save your scenario response before taking the assessment." }, { status: 422, headers: noStore });
      }
      const answers = body.answers;
      if (!Array.isArray(answers) || answers.length !== mod.questions.length ||
        !answers.every(v => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 3)) {
        return NextResponse.json({ error: "Please answer every assessment question." }, { status: 422, headers: noStore });
      }
      const correctCount = mod.questions.filter((q,i) => q[2] === answers[i]).length;
      const score = Math.round(100 * correctCount / mod.questions.length);
      const passed = score >= FOUNDATIONS_PASS_MARK;
      current = {
        ...current, attempts: (current.attempts ?? 0) + 1,
        passed: !!current.passed || passed,
        score: Math.max(current.score ?? 0, score),
        lastSubmitted: new Date().toISOString()
      };
      result = {
        score, passed, correctCount, questionCount: mod.questions.length,
        review: mod.questions.map((q,i) => ({ correct: q[2], explanation: q[3], selected: answers[i] }))
      };
    }

    const progress: FoundationProgress = {
      ...before,
      lastModule: mod.slug,
      modules: { ...before.modules, [mod.slug]: current }
    };
    const { error: saveError } = await auth.db.from("aspectus_foundations_progress").upsert({
      user_id: auth.user.id, course_slug: FOUNDATIONS_COURSE_SLUG,
      progress, updated_at: new Date().toISOString()
    }, { onConflict: "user_id,course_slug" });
    if (saveError) throw saveError;
    return NextResponse.json({ ...result, progress }, { headers: noStore });
  } catch {
    return NextResponse.json({ error: "Could not save progress. Your other learning records were not changed." },
      { status: 503, headers: noStore });
  }
}
