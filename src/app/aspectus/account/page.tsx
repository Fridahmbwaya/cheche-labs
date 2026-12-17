/* eslint-disable react/no-unescaped-entities */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { ShieldCheck, KeyRound, UserRound } from "lucide-react";

const db = createClient();
const USERNAME = /^[a-z][a-z0-9._-]{2,23}$/;

export default function AspectusAccountSettings() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [passwordSetupDone, setPasswordSetupDone] = useState(false);
  const [username, setUsername] = useState("");
  const [savedUsername, setSavedUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busyName, setBusyName] = useState(false);
  const [busyPassword, setBusyPassword] = useState(false);
  const [nameMessage, setNameMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [error, setError] = useState("");
  const [welcome, setWelcome] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { data: auth, error: authError } = await db.auth.getUser();
        if (authError || !auth.user) { window.location.replace("/aspectus/sign-in"); return; }
        if (!auth.user.email_confirmed_at) throw new Error("Please confirm your email address first.");
        const { data: profile } = await db.from("users").select("id,is_active").eq("id",auth.user.id).maybeSingle();
        if (!profile?.is_active) throw new Error("Your active Aspectus account could not be verified. Please contact an administrator.");
        const [usernameResult, passwordResult] = await Promise.all([
          db.from("aspectus_usernames").select("username").eq("user_id",auth.user.id).maybeSingle(),
          db.from("aspectus_password_setup").select("completed_at").eq("user_id",auth.user.id).maybeSingle()
        ]);
        if (usernameResult.error) throw usernameResult.error;
        if (passwordResult.error) throw passwordResult.error;
        const data = usernameResult.data;
        if (!active) return;
        const existing = data?.username || "";
        let pending = "";
        try { pending = localStorage.getItem("aspectus-pending-username:" + (auth.user.email ?? "").toLowerCase()) || ""; } catch { /* optional */ }
        setEmail(auth.user.email ?? "");
        setUserId(auth.user.id);
        setPasswordSetupDone(!!passwordResult.data);
        setSavedUsername(existing);
        setUsername(existing || pending);
        setWelcome(new URLSearchParams(window.location.search).get("welcome") === "1");
      } catch (err) { if (active) setError(err instanceof Error ? err.message : "Account setup is unavailable."); }
      finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, []);

  async function saveUsername() {
    if (busyName) return;
    setNameMessage("");
    const desired = username.trim().toLowerCase();
    if (!USERNAME.test(desired)) { setNameMessage("Use 3–24 characters beginning with a letter; letters, numbers, periods, underscores or hyphens only."); return; }
    setBusyName(true);
    try {
      const { data, error } = await db.rpc("aspectus_set_username", { p_username: desired });
      if (error) throw error;
      const value = typeof data === "string" ? data : desired;
      setUsername(value); setSavedUsername(value);
      try { localStorage.removeItem("aspectus-pending-username:" + email.toLowerCase()); } catch { /* optional */ }
      setNameMessage("Username saved! Now move to Step 2 below to create your first password.");
    } catch (err) { setNameMessage(err instanceof Error ? err.message : "Unable to save username."); }
    finally { setBusyName(false); }
  }

  async function savePassword() {
    if (busyPassword) return;
    setPasswordMessage("");
    if (password.length < 12) { setPasswordMessage("Choose a password with at least 12 characters."); return; }
    if (password !== confirm) { setPasswordMessage("Passwords do not match."); return; }
    setBusyPassword(true);
    try {
      const { error } = await db.auth.updateUser({ password });
      if (error) throw error;
      setPassword(""); setConfirm("");
      if (!passwordSetupDone) {
        const { error: trackingError } = await db.from("aspectus_password_setup").insert({ user_id: userId });
        if (trackingError && trackingError.code !== "23505") {
          setPasswordMessage("Your new password was saved successfully, but we could not record the setup status. Your account and learning progress are safe. You can already sign in with your new password.");
          return;
        }
        setPasswordSetupDone(true);
      }
      setPasswordMessage("Your password is saved. Use your existing email address or saved username and this password to sign in.");
    } catch (err) { setPasswordMessage(err instanceof Error ? err.message : "Unable to update password."); }
    finally { setBusyPassword(false); }
  }

  const setupComplete = passwordSetupDone && !!savedUsername;
  const field = "mt-2 w-full rounded-xl border border-[#D9CEC3] bg-white px-4 py-3.5 text-base text-[#373435] outline-none focus:border-[#165C3D] focus:ring-2 focus:ring-[#D7EBDC]";
  return <main className="min-h-screen bg-[#FFF9F2] px-5 py-10 text-[#373435]">
    <div className="mx-auto max-w-3xl">
      {setupComplete ? <Link href="/aspectus" className="font-bold text-[#165C3D] hover:underline">← Back to Learning Hub</Link> :
        <span className="text-sm font-bold text-[#165C3D]">Aspectus Learning Hub · Secure account setup</span>}
      <header className="mt-7 rounded-3xl bg-[#165C3D] p-8 text-white">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#F6D4A0]">Your Aspectus account</p>
        <h1 className="mt-3 text-3xl font-extrabold">{setupComplete ? "Your sign-in settings" : "Finish setting up your existing account"}</h1>
        <p className="mt-3 text-[#E5EFE8]">No new account and no loss of progress: this keeps all your learning, scores, submissions, and reviewer feedback on the same profile.</p>
      </header>
      {loading ? <p className="mt-7 rounded-2xl bg-white p-6">Checking your account…</p> :
        error ? <p role="alert" className="mt-7 rounded-2xl border border-red-300 bg-red-50 p-5">{error}</p> :
        <div className="mt-7 space-y-6">
          {!setupComplete && <nav aria-label="First-time login setup steps" className="grid grid-cols-2 gap-3">
            <div className={"rounded-2xl border p-4 " + (savedUsername ? "border-[#9BCDAE] bg-[#EAF7EC]" : "border-[#D8E7DD] bg-white")}>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#165C3D]">Step 1 of 2 {savedUsername ? "✓" : ""}</p>
              <p className="mt-1 text-sm font-bold">Choose a username</p>
            </div>
            <div className={"rounded-2xl border p-4 " + (passwordSetupDone ? "border-[#9BCDAE] bg-[#EAF7EC]" : savedUsername ? "border-[#D8E7DD] bg-white" : "border-[#EADFD3] bg-[#F6F2EC]")}>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#165C3D]">Step 2 of 2 {passwordSetupDone ? "✓" : ""}</p>
              <p className="mt-1 text-sm font-bold">Create your password</p>
            </div>
          </nav>}
          {!setupComplete && <p role="note" className="rounded-xl border border-[#A7D5B9] bg-[#F0FAF2] p-5 text-sm font-medium leading-7">
            <strong>First-time setup:</strong> You're already signed in to your existing Aspectus account.
            Choose your username and create a password below. No new account is created and your modules,
            submissions, quiz scores, progress and reviewer feedback stay under the same employee profile.
          </p>}
          {setupComplete && <p className="rounded-xl border border-[#A7D5B9] bg-[#F0FAF2] p-5 text-sm font-medium leading-7">
            ✓ Your username and password setup is complete. You can sign in with <strong>{savedUsername}</strong> or your email address.
          </p>}
          {welcome && <p className="rounded-xl bg-white p-4 text-sm text-[#165C3D]">Your email has been confirmed. Finish setting up your login details below.</p>}
          <section className="rounded-2xl border border-[#EADFD3] bg-white p-6">
            <div className="flex items-center gap-2"><UserRound className="text-[#165C3D]"/><h2 className="text-xl font-extrabold">{savedUsername ? "Step 1 — Username saved ✓" : "Step 1 — Choose your username"}</h2></div>
            <p className="mt-2 text-sm text-[#6D6259]">This will be your sign-in name. Your existing email remains attached to your account.</p>
            <p className="mt-2 text-sm text-[#6D6259]">Email: <strong>{email}</strong></p>
            <label className="mt-5 block text-sm font-bold" htmlFor="aspectus-username">Username
              <input id="aspectus-username" autoComplete="username" className={field} value={username}
                onChange={e => {setUsername(e.target.value);setNameMessage("");}} placeholder="e.g. fridah.mbwaya" />
            </label>
            <p className="mt-2 text-xs text-[#6D6259]">{savedUsername ? "Current username: " + savedUsername : "Choose your first username."} Usernames must be unique.</p>
            {nameMessage && <p role="status" className="mt-4 rounded-xl bg-[#EDF8EF] p-4 text-sm leading-6">{nameMessage}</p>}
            <button type="button" onClick={saveUsername} disabled={busyName || !USERNAME.test(username.trim().toLowerCase())}
              className="mt-5 rounded-xl bg-[#165C3D] px-6 py-3 font-bold text-white disabled:opacity-40">
              {busyName ? "Saving…" : savedUsername ? "Update username" : "Save username and continue"}
            </button>
          </section>
          <section className="rounded-2xl border border-[#EADFD3] bg-white p-6">
            <div className="flex items-center gap-2"><KeyRound className="text-[#165C3D]"/><h2 className="text-xl font-extrabold">{passwordSetupDone ? "Step 2 — Password saved ✓" : "Step 2 — Create your first password"}</h2></div>
            {!savedUsername && <p className="mt-3 rounded-xl border border-[#F0D7AF] bg-[#FFF6E8] px-4 py-3 text-sm font-semibold text-[#84571C]">First, complete Step 1 above by saving a username.</p>}
            <p className="mt-2 text-sm leading-7 text-[#6D6259]">Use at least 12 characters. This updates the login credentials for your <strong>existing</strong> account; it does not affect your learning history. Supabase securely stores the password hash, not the Learning Hub.</p>
            <label className="mt-5 block text-sm font-bold">{passwordSetupDone ? "New password" : "Create password"}
              <input name="new-password" type="password" autoComplete="new-password" disabled={!savedUsername} className={field}
                minLength={12} value={password} onChange={e => setPassword(e.target.value)} />
            </label>
            <label className="mt-4 block text-sm font-bold">Confirm new password
              <input name="confirm-password" type="password" autoComplete="new-password" disabled={!savedUsername} className={field}
                minLength={12} value={confirm} onChange={e => setConfirm(e.target.value)} />
            </label>
            {passwordMessage && <p role="status" className="mt-4 rounded-xl bg-[#EDF8EF] p-4 text-sm leading-6">{passwordMessage}</p>}
            <button type="button" onClick={savePassword} disabled={busyPassword || !savedUsername || password.length < 12 || password !== confirm}
              className="mt-5 rounded-xl bg-[#165C3D] px-6 py-3 font-bold text-white disabled:opacity-40">
              {busyPassword ? "Saving…" : passwordSetupDone ? "Update password" : "Set up my password"}
            </button>
          </section>
          {setupComplete && <section aria-label="Setup complete" role="status" className="rounded-2xl border-2 border-[#8AC4A1] bg-[#EFFAF1] p-6">
            <div className="flex items-center gap-3"><ShieldCheck className="text-[#165C3D]"/><h2 className="text-xl font-extrabold text-[#165C3D]">You're all set!</h2></div>
            <p className="mt-3 text-sm leading-7 text-[#365847]">Your first-time account setup is complete. From now on, sign in with <strong>{savedUsername}</strong> or <strong>{email}</strong> and the password you chose. Your previous modules, progress and feedback are still on this same account.</p>
            <Link href="/aspectus" className="mt-5 inline-block rounded-xl bg-[#165C3D] px-6 py-3 text-sm font-extrabold text-white">Continue to my Learning Hub →</Link>
          </section>}
          <button type="button" onClick={async()=>{await db.auth.signOut();window.location.replace("/aspectus/sign-in");}} className="text-sm font-bold text-[#6D6259] underline">
            Not your account? Sign out
          </button>
          <p className="flex items-center gap-2 text-sm text-[#6D6259]"><ShieldCheck size={18} className="text-[#165C3D]"/> Your account roles and course access have not changed.</p>
        </div>}
    </div>
  </main>;
}
