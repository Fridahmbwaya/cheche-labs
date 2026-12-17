"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { nextAspectusDestination } from "@/lib/aspectus-onboarding";

export default function AspectusPasswordTransition({ userId }: { userId: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let alive = true;
    const db = createClient();
    async function check() {
      const [nameResult, setupResult] = await Promise.all([
        db.from("aspectus_usernames").select("username").eq("user_id", userId).maybeSingle(),
        db.from("aspectus_password_setup").select("completed_at").eq("user_id", userId).maybeSingle()
      ]);
      if (!alive) return;
      if (nameResult.error || setupResult.error) {
        // Never redirect-loop if account setup lookup is unavailable.
        setShow(true);
        return;
      }
      const next = nextAspectusDestination({
        hasUsername: !!nameResult.data?.username,
        hasFirstPassword: !!setupResult.data?.completed_at
      });
      if (next !== "/aspectus") {
        window.location.replace(next);
      } else {
        setShow(false);
      }
    }
    void check();
    return () => { alive = false; };
  }, [userId]);

  if (!show) return null;
  return (
    <section aria-label="Important account update" className="rounded-2xl border border-[#B8D9C3] bg-[#F0F8F1] p-5 sm:p-6">
      <p className="text-xs font-extrabold uppercase tracking-wider text-[#165C3D]">Account update · Keep your learning history</p>
      <h2 className="mt-2 text-xl font-extrabold text-[#165C3D]">Complete your login setup</h2>
      <p className="mt-2 max-w-3xl text-sm leading-7 text-[#365847]">
        The Learning Hub now supports password sign-in. Finish your existing account setup before returning to your courses: please
        <strong> keep using this account</strong> rather than signing up again. Your course progress,
        submissions, assigned modules and reviewer feedback remain attached to your existing profile.
      </p>
      <a href="/aspectus/account"
        className="mt-4 inline-block rounded-xl bg-[#165C3D] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#10462F]">
        Create my first password →
      </a>
    </section>
  );
}
