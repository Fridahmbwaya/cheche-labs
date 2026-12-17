import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { FOUNDATIONS_COURSE_SLUG, foundationsModules } from "@/lib/aspectus-foundations-course";
import type { FoundationProgress } from "@/lib/aspectus-foundations-types";
import FoundationsExperience from "./FoundationsExperience";

export const dynamic = "force-dynamic";

function MessagePage({ title, message, login = false }: { title: string; message: string; login?: boolean }) {
  return <main className="mx-auto mt-20 max-w-lg rounded-3xl border bg-white p-8 text-[#373435]">
    <p className="text-xs font-extrabold uppercase tracking-wide text-[#165C3D]">Aspectus Foundations · Private pilot</p>
    <h1 className="mt-3 text-3xl font-extrabold">{title}</h1>
    <p className="mt-4 leading-7">{message}</p>
    {login ?
      <a className="mt-6 inline-block rounded-xl bg-[#165C3D] px-5 py-3 font-bold text-white" href="/aspectus/sign-in">Continue to Aspectus sign-in</a> :
      <Link className="mt-6 inline-block underline" href="/aspectus">Back to Learning Hub</Link>}
  </main>;
}

export default async function Foundations() {
  const db = createClient();
  const { data: auth, error } = await db.auth.getUser();
  const user = auth.user;
  if (error || !user) return <MessagePage title="Sign in to continue"
    message="This course is available to one authorized Aspectus pilot account. Use fridahmunji@gmail.com to sign in, then return here." login />;

  if (user.email?.toLowerCase() !== "fridahmunji@gmail.com" || !user.email_confirmed_at) {
    return <MessagePage title="This course is restricted"
      message="Your account does not have access to this private Foundations pilot." />;
  }

  const { data: profile, error: profileError } = await db.from("users")
    .select("id,is_active").eq("id",user.id).maybeSingle();
  if (profileError || !profile?.is_active) {
    return <MessagePage title="Account check unavailable"
      message="The active Aspectus account could not be verified. No private course content has been disclosed." />;
  }

  // The private pilot follows the same first-time login flow as the main Hub.
  const [username, passwordSetup] = await Promise.all([
    db.from("aspectus_usernames").select("username").eq("user_id",user.id).maybeSingle(),
    db.from("aspectus_password_setup").select("completed_at").eq("user_id",user.id).maybeSingle()
  ]);
  if (username.error || passwordSetup.error) {
    return <MessagePage title="Account setup check unavailable"
      message="We couldn't verify whether first-time login setup is complete. No course data has been changed. Please open your account settings again." />;
  }
  if (!username.data?.username || !passwordSetup.data?.completed_at) {
    redirect("/aspectus/account?setup=1");
  }

  const { data: stored, error: progressError } = await db.from("aspectus_foundations_progress")
    .select("progress").eq("user_id",user.id).eq("course_slug",FOUNDATIONS_COURSE_SLUG).maybeSingle();
  if (progressError) return <MessagePage title="Progress service unavailable"
    message="Your account is verified, but private progress storage is currently unavailable. Please reopen this page when database access is restored." />;

  // Remove answer keys before any lesson data crosses the server/client boundary.
  const safeModules = foundationsModules.map(({ questions, ...mod }) => ({
    ...mod, questions: questions.map(([prompt, options]) => ({ prompt, options }))
  }));
  const initialProgress = (stored?.progress && typeof stored.progress === "object" && !Array.isArray(stored.progress)
    ? stored.progress : {}) as FoundationProgress;

  return <FoundationsExperience modules={safeModules} initialProgress={initialProgress} />;
}
