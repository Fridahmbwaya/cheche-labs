import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export default async function Foundations() {
  const db = createClient();
  const { data: { user }, error } = await db.auth.getUser();
  if (error || !user || user.email?.toLowerCase() !== "fridahmunji@gmail.com" || !user.email_confirmed_at) notFound();
  const { data: profile } = await db.from("users").select("id,is_active").eq("id",user.id).maybeSingle();
  if (!profile?.is_active) notFound();
  const modules = ["Welcome to Aspectus","Our business and customers","Being an Aspectus employee","Introduction to solar energy","PV systems and components","Solar water heating","Solar lighting","Water pumping and agriculture","Sales and customer journey","Technical operations and safety","Finance, procurement and inventory","Aspectus business challenge"];
  return <main className="mx-auto max-w-5xl px-5 py-10 text-[#373435]">
    <Link href="/aspectus" className="underline">Back to Learning Hub</Link>
    <header className="my-6 rounded-3xl bg-[#165C3D] p-8 text-white"><p className="text-sm uppercase tracking-widest">Private pilot · Foundations</p><h1 className="mt-3 text-4xl font-bold">Welcome to Aspectus</h1><p className="mt-3 text-lg">Build shared company knowledge, regardless of your role.</p></header>
    <div className="grid gap-6 md:grid-cols-[1fr_2fr]"><aside className="rounded-2xl border p-5"><h2 className="font-bold">Course roadmap</h2><ol className="mt-4 space-y-3">{modules.map((title,i)=><li key={title} className="text-sm">{i+1}. {title} <span className="block text-gray-500">{i===0?"Draft lesson":"In development"}</span></li>)}</ol></aside>
    <article className="space-y-6 rounded-2xl border p-6"><h2 className="text-2xl font-bold">1. Welcome to the team</h2><p>Whether you join sales, technical, marketing, finance or administration, your work contributes to the customer experience. Understanding the wider business helps you collaborate and communicate confidently.</p><h3 className="text-xl font-bold">Our story</h3><p>Aspectus has operated since 2015, providing solar installation and maintenance solutions. Company figures and licensing details are pending confirmation before publication.</p><h3 className="text-xl font-bold">Our solutions</h3><ul className="list-disc space-y-2 pl-5"><li>Solar photovoltaic power: electricity from sunlight.</li><li>Solar water heating: using sunlight to heat water.</li><li>Solar outdoor lighting: lighting for outdoor spaces.</li><li>Solar water pumping: using solar electricity to move water.</li><li>Renewable energy solutions for agriculture.</li></ul><h3 className="text-xl font-bold">Professional judgment</h3><p>Understand the customer need before recommending a solution. If you cannot verify a technical claim, consult the appropriate colleague rather than guessing.</p><details className="rounded-xl bg-[#F2FCF6] p-4"><summary className="cursor-pointer font-semibold">Knowledge check: Which solution directly generates electricity from sunlight?</summary><p className="mt-3">Solar photovoltaic (PV) power. Solar water heating instead uses sunlight to heat water.</p></details><p className="text-sm text-gray-600">Draft preview only. Assessment scoring and persistent progress are not yet implemented.</p></article></div>
  </main>;
}
