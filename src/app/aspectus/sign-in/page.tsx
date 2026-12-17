/* eslint-disable react/no-unescaped-entities */
"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { nextAspectusDestination } from "@/lib/aspectus-onboarding";
import { Eye, EyeOff, LockKeyhole, SunMedium, UserRound, ArrowRight, ShieldCheck } from "lucide-react";

type Mode = "login" | "signup" | "link" | "reset";
const PASSWORD_MIN = 12;
const usernamePattern = /^[a-z][a-z0-9._-]{2,23}$/;

export default function AspectusSignIn() {
  const [mode, setMode] = useState<Mode>("login");
  const [login, setLogin] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const db = createClient();

  useEffect(() => {
    // If a learner opens the sign-in page while already signed in on this
    // origin, don't ask for another magic link: continue their setup.
    let active = true;
    async function resumeExistingAccount() {
      const client = createClient();
      const { data: auth, error: authError } = await client.auth.getUser();
      if (!active || authError || !auth.user) return;
      const { data: profile, error: profileError } = await client.from("users")
        .select("id,is_active").eq("id",auth.user.id).maybeSingle();
      if (!active || profileError || !profile?.is_active) return;
      const [name, passwordSetup] = await Promise.all([
        client.from("aspectus_usernames").select("username").eq("user_id",auth.user.id).maybeSingle(),
        client.from("aspectus_password_setup").select("completed_at").eq("user_id",auth.user.id).maybeSingle()
      ]);
      if (!active || name.error || passwordSetup.error) return;
      const next = nextAspectusDestination({
        hasUsername: !!name.data?.username,
        hasFirstPassword: !!passwordSetup.data?.completed_at
      });
      if (next !== "/aspectus") window.location.replace(next);
    }
    void resumeExistingAccount();
    return () => { active = false; };
  }, []);

  function changeMode(value: Mode) {
    setMode(value); setError(""); setSuccess("");
    setPassword(""); setConfirm("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError(""); setSuccess("");
    try {
      if (mode === "login") {
        const response = await fetch("/api/aspectus/auth/password-login", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ login: login.trim(), password })
        });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Unable to sign in.");
        window.location.assign(payload.next || "/aspectus");
        return;
      }

      const normalized = email.trim().toLowerCase();
      if (!normalized.includes("@")) throw new Error("Enter a valid email address.");

      if (mode === "signup") {
        const userName = username.trim().toLowerCase();
        if (!usernamePattern.test(userName))
          throw new Error("Choose a 3–24 character username starting with a letter. Only letters, numbers, dots, underscores and hyphens are allowed.");
        if (password.length < PASSWORD_MIN) throw new Error("Use a password of at least 12 characters.");
        if (password !== confirm) throw new Error("The passwords do not match.");

        const eligibility = await fetch("/api/aspectus/auth/check-invite", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: normalized })
        });
        const info = await eligibility.json();
        if (!eligibility.ok) throw new Error(info.error || "Could not verify your invitation.");
        if (!info.allowed) throw new Error("This email has not yet been invited to Aspectus. Please ask an administrator for an invitation.");

        const { error: signupError } = await db.auth.signUp({
          email: normalized, password,
          options: { emailRedirectTo: window.location.origin + "/aspectus/auth/callback?flow=signup" }
        });
        if (signupError) throw signupError;
        try { localStorage.setItem("aspectus-pending-username:" + normalized, userName); } catch { /* Optional convenience only */ }
        setSuccess("Check your email for the account confirmation link. After verification, you can finish setting up your username. If you already have an Aspectus account, use your existing email sign-in link to set a password instead.");
        setPassword(""); setConfirm("");
        return;
      }

      if (mode === "link") {
        const { error: otpError } = await db.auth.signInWithOtp({
          email: normalized, options: { shouldCreateUser: false, emailRedirectTo: window.location.origin + "/aspectus/auth/callback?flow=setup" }
        });
        if (otpError) throw otpError;
        setSuccess("Check your inbox for a secure sign-in link. Open it to verify your existing account. If your setup is incomplete, the Learning Hub will guide you through choosing a username and creating your first password.");
        return;
      }
      const { error: resetError } = await db.auth.resetPasswordForEmail(normalized, {
        redirectTo: window.location.origin + "/aspectus/auth/callback?flow=recovery"
      });
      if (resetError) throw resetError;
      setSuccess("If an account exists for this email, you'll receive a password reset email.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  const inputClass = "mt-2 w-full rounded-xl border border-[#DDCFC0] bg-white px-4 py-3.5 text-base text-[#373435] outline-none focus:border-[#287749] focus:ring-2 focus:ring-[#B8D7C2]";
  return <main className="min-h-screen bg-[#FFF9F2] text-[#373435]">
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:min-h-screen md:grid-cols-2 md:items-center md:py-16">
      <section className="rounded-3xl bg-[#14593B] p-8 text-white md:p-12">
        <div className="flex items-center gap-3"><SunMedium size={38} className="text-[#FAD397]" /><span className="text-xl font-black">Aspectus Learning Hub</span></div>
        <p className="mt-16 text-sm font-extrabold uppercase tracking-widest text-[#FAD397]">Your space to learn and grow</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Your next chapter starts here.</h1>
        <p className="mt-6 text-lg leading-8 text-[#E1F0E6]">Explore your learning journey, complete modules and build confidence at work. Save your progress and return whenever you're ready.</p>
        <div className="mt-12 space-y-5 text-sm text-[#E1F0E6]">
          <p className="flex items-center gap-3"><ShieldCheck className="text-[#FAD397]" /> Your account and learning records remain private.</p>
          <p className="flex items-center gap-3"><UserRound className="text-[#FAD397]" /> Each team member has their own learning journey.</p>
          <p className="flex items-center gap-3"><LockKeyhole className="text-[#FAD397]" /> Sign in with a saved username and password.</p>
        </div>
      </section>

      <section className="rounded-3xl border border-[#EADFD3] bg-white p-6 shadow-sm sm:p-9">
        <div className="mb-6">
          <Link href="/preview/aspectus-welcome.html" className="text-sm font-bold text-[#165C3D] hover:underline">← About the Learning Hub</Link>
          <h2 className="mt-5 text-3xl font-extrabold">{mode === "login" ? "Welcome back" : mode === "signup" ? "Create an account (new employees only)" : mode === "link" ? "Verify your existing account" : "Reset your password"}</h2>
          <p className="mt-2 text-sm leading-6 text-[#72685D]">
            {mode === "login" ? "Enter your username or email address and password." :
              mode === "signup" ? "Use this only if you are newly invited and have never accessed the Learning Hub. Existing employees should use first-time password setup, not create a second account." :
              mode === "link" ? "Step 1: Enter the email you already use at Aspectus. We will email you a secure link and guide you straight into first-time password setup." :
              "We will send a secure password-reset link to your account email."}
          </p>
        </div>
        {(mode === "login" || mode === "signup") && <div className="mb-6 grid grid-cols-2 rounded-xl bg-[#F6EFE5] p-1">
          <button type="button" onClick={() => changeMode("login")} className={"rounded-lg px-3 py-3 text-sm font-bold " + (mode === "login" ? "bg-white shadow text-[#165C3D]" : "text-[#72685D]")}>Sign in</button>
          <button type="button" onClick={() => changeMode("signup")} className={"rounded-lg px-3 py-3 text-sm font-bold " + (mode === "signup" ? "bg-white shadow text-[#165C3D]" : "text-[#72685D]")}>New employee only</button>
        </div>}
        {mode === "login" && <div role="note" className="mb-5 rounded-xl border-2 border-[#9BCDAE] bg-[#F0F8F1] p-5 text-sm leading-7 text-[#165C3D]">
  <strong className="block text-lg">First time setting up a password?</strong>
  <p>Keep your existing account and all your learning progress. We will email you a secure link to verify your identity, then take you directly to a guided two-step setup.</p>
  <button type="button" onClick={() => changeMode("link")}
    className="mt-3 rounded-xl bg-[#165C3D] px-5 py-3 text-sm font-extrabold text-white">
    Start first-time password setup →
  </button>
</div>}
{mode === "signup" && <div role="note" className="mb-5 rounded-xl border border-[#B6DCC1] bg-[#F0F8F1] p-4 text-sm leading-6 text-[#165C3D]">
  <strong>Already have an Aspectus Learning Hub account?</strong> Do not create a replacement account.
  <button type="button" onClick={() => changeMode("link")} className="ml-1 font-extrabold underline">Use your existing email to sign in</button>,
  then set or confirm your password in <strong>Username &amp; password settings</strong>. Your existing progress and reviewer history will stay linked to your account.
</div>}
<form onSubmit={submit} className="space-y-5">
          {mode === "login" ? <label className="block text-sm font-bold">Username or email
            <input name="username" autoComplete="username" required minLength={3} maxLength={254}
              className={inputClass} placeholder="e.g. fridah or name@example.com"
              value={login} onChange={e => setLogin(e.target.value)} />
          </label> : <>
            <label className="block text-sm font-bold">Email address
              <input name="email" type="email" autoComplete="email" required className={inputClass}
                placeholder="name@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </label>
            {mode === "signup" && <label className="block text-sm font-bold">Choose a username
              <input name="new-username" autoComplete="off" required className={inputClass}
                placeholder="e.g. fridah.mbwaya" value={username} onChange={e => setUsername(e.target.value)} />
              <span className="mt-1 block text-xs font-normal text-[#72685D]">3–24 characters, beginning with a letter.</span>
            </label>}
          </>}
          {(mode === "login" || mode === "signup") && <div>
            <label className="block text-sm font-bold" htmlFor="aspectus-password">Password</label>
            <div className="relative">
              <input id="aspectus-password" name={mode === "login" ? "password" : "new-password"}
                type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"}
                required minLength={mode === "signup" ? PASSWORD_MIN : undefined} className={inputClass + " pr-12"}
                value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••••••" />
              <button type="button" className="absolute right-3 top-5 p-2 text-[#786F66]"
                onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
              </button>
            </div>
          </div>}
          {mode === "signup" && <label className="block text-sm font-bold">Confirm password
            <input name="confirm-password" type={showPassword ? "text" : "password"} autoComplete="new-password"
              required minLength={PASSWORD_MIN} className={inputClass} value={confirm}
              onChange={e => setConfirm(e.target.value)} />
          </label>}
          {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
          {success && <p role="status" className="rounded-xl border border-[#9BCDAE] bg-[#F0F8F1] p-4 text-sm leading-7 text-[#165C3D]">{success}</p>}
          <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#165C3D] px-6 py-4 text-base font-bold text-white hover:bg-[#0B492B] disabled:opacity-50">
            {busy ? "Working…" : mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : mode === "link" ? "Email me my secure setup link" : "Send reset link"}
            {!busy && <ArrowRight size={18}/>}
          </button>
        </form>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E7DC] pt-6 text-sm">
          {mode === "login" ? <>
            <button onClick={() => changeMode("link")} className="font-bold text-[#165C3D] hover:underline">Use email link instead</button>
            <button onClick={() => changeMode("reset")} className="text-[#786F66] hover:underline">Forgot password?</button>
          </> : <button onClick={() => changeMode("login")} className="font-bold text-[#165C3D] hover:underline">← Back to sign in</button>}
          {mode === "signup" && <button onClick={() => changeMode("link")} className="text-[#786F66] hover:underline">Already have an account?</button>}
        </div>
        <p className="mt-5 text-xs leading-6 text-[#8A8078]">Access is limited to approved Aspectus team accounts. Creating an account does not automatically grant access to private courses.</p>
      </section>
    </div>
  </main>;
}
