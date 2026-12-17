/* eslint-disable react/no-unescaped-entities */
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { FoundationModule, FoundationProgress } from "@/lib/aspectus-foundations-types";

export type FoundationViewModule = Omit<FoundationModule, "questions"> & {
  questions: { prompt: string; options: string[] }[];
};

type AssessmentReview = { correct: number; explanation: string; selected: number };
type AssessmentResult = {
  moduleSlug: string; score: number; passed: boolean;
  correctCount: number; questionCount: number; review: AssessmentReview[];
};

function completed(progress: FoundationProgress, slug: string) {
  return !!progress.modules?.[slug]?.passed;
}

export default function FoundationsExperience({
  modules, initialProgress
}: {
  modules: FoundationViewModule[];
  initialProgress: FoundationProgress;
}) {
  const [index, setIndex] = useState(() => Math.max(0, modules.findIndex(m => m.slug === initialProgress.lastModule)));
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState<FoundationProgress>(initialProgress);
  const [drafts, setDrafts] = useState<Record<string,string>>(() =>
    Object.fromEntries(Object.entries(initialProgress.modules ?? {}).map(([id,value]) => [id,value.response ?? ""]))
  );
  const [answers, setAnswers] = useState<Record<string,number[]>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [showGuide, setShowGuide] = useState(false);

  const mod = modules[index];
  const saved = progress.modules?.[mod.slug];
  const steps = useMemo(() => [
    ...mod.lessons.map(l => l.title), "Apply it", "Assessment"
  ], [mod]);
  const courseDone = modules.filter(m => completed(progress,m.slug)).length;
  const totalMinutes = modules.reduce((sum,m) => sum+m.minutes,0);
  const moduleResult = result?.moduleSlug === mod.slug ? result : null;
  const currentAnswers = answers[mod.slug] ?? [];
  const responseMin = mod.slug === "aspectus-business-challenge" ? 100 : 35;
  const responseDraft = drafts[mod.slug] ?? "";

  useEffect(() => {
    let alive = true;
    fetch("/api/aspectus/foundations/progress", { cache: "no-store" })
      .then(async response => {
        if (!response.ok) throw new Error("Could not refresh saved progress.");
        return response.json();
      })
      .then(data => {
        if (!alive || !data.progress) return;
        setProgress(data.progress as FoundationProgress);
        setDrafts(old => ({
          ...Object.fromEntries(Object.entries((data.progress as FoundationProgress).modules ?? {}).map(([id,p]) =>
            [id,p.response ?? ""])),
          ...old
        }));
      })
      .catch(() => { if (alive) setNotice("Your saved progress could not be refreshed. New work will still be saved when submitted."); });
    return () => { alive = false; };
  }, []);

  function choose(nextIndex: number) {
    if (nextIndex < 0 || nextIndex >= modules.length) return;
    setIndex(nextIndex);
    setStep(0);
    setResult(null);
    setErrorMessage("");
    setNotice("");
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function changeAnswer(questionIndex: number, optionIndex: number) {
    const next = mod.questions.map((_,i) => currentAnswers[i] ?? -1);
    next[questionIndex] = optionIndex;
    setAnswers(old => ({ ...old, [mod.slug]: next }));
    setResult(null);
    setErrorMessage("");
  }

  async function saveScenario() {
    if (busy) return;
    setBusy(true);
    setErrorMessage("");
    setNotice("");
    try {
      const response = await fetch("/api/aspectus/foundations/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "response", moduleId: mod.slug, response: responseDraft })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save your answer.");
      setProgress(data.progress as FoundationProgress);
      setNotice("Your scenario response is saved to your private learning record.");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not save your response.");
    } finally {
      setBusy(false);
    }
  }

  async function gradeAssessment() {
    if (busy) return;
    setBusy(true);
    setErrorMessage("");
    setNotice("");
    try {
      const response = await fetch("/api/aspectus/foundations/progress", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "quiz", moduleId: mod.slug, answers: currentAnswers })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not score your assessment.");
      setProgress(data.progress as FoundationProgress);
      setResult({
        moduleSlug: mod.slug, score: data.score, passed: data.passed,
        correctCount: data.correctCount, questionCount: data.questionCount, review: data.review
      });
      setNotice(data.passed ? "Passed. Your module completion is saved." : "Your attempt is saved. Review the feedback and try again.");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not grade your assessment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF9F2] text-[#373435]">
      <header className="border-b border-[#EADFD3] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.15em] text-[#257348]">Aspectus Learning Hub</p>
            <p className="text-xl font-extrabold">Foundations <span className="ml-2 rounded-full bg-[#FEEBD5] px-3 py-1 text-xs font-bold text-[#855924]">PRIVATE PILOT</span></p>
          </div>
          <Link href="/aspectus" className="rounded-xl border border-[#EADFD3] px-4 py-2 text-sm font-bold hover:bg-[#FFF3E3]">← Back to Learning Hub</Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-7 rounded-3xl bg-[#165C3D] p-6 text-white md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#DCE8DF]">Your company-wide introduction</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold md:text-4xl">Know Aspectus. Serve with confidence.</h1>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[#E3EFE6]">
                Twelve guided modules connecting company knowledge, solar solutions, customer service and day-to-day operations.
                Designed for every role and piloted privately before wider assignment.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 px-5 py-4">
              <p className="text-3xl font-black">{courseDone}<span className="text-lg font-medium text-[#E3EFE6]"> / 12</span></p>
              <p className="text-xs text-[#E3EFE6]">Modules passed</p>
            </div>
          </div>
          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/25"><div className="h-full rounded-full bg-[#F4C583] transition-all" style={{width: String(courseDone / 12 * 100) + "%"}}/></div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#E3EFE6]">
            <span>{totalMinutes} minutes estimated learning time</span><span>60 knowledge-check questions</span>
            <span>80% score required per module</span><span>Progress saved to your account</span>
          </div>
        </div>

        {courseDone === 12 && (
          <div role="status" className="mb-6 rounded-2xl border border-[#A5D6B6] bg-[#EDF9F0] p-5">
            <p className="text-lg font-bold text-[#165C3D]">All 12 Foundations modules completed</p>
            <p className="mt-1 text-sm">You have passed every module assessment and submitted each practical scenario. This is a pilot completion record, not a technical qualification.</p>
          </div>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="rounded-3xl border border-[#EADFD3] bg-white p-4 lg:sticky lg:top-6">
            <div className="flex items-center justify-between px-2 pb-3">
              <h2 className="font-extrabold">Course map</h2>
              <span className="text-xs text-[#6B6466]">Choose any module</span>
            </div>
            {["Know Aspectus","Understand Our Solutions","Understand How We Operate","Apply Your Knowledge"].map(section => (
              <section key={section} className="mt-4">
                <p className="px-2 pb-2 text-xs font-extrabold uppercase tracking-wide text-[#86694D]">{section}</p>
                <div className="space-y-1">
                  {modules.map((item,i) => item.section !== section ? null : (
                    <button key={item.slug} type="button" onClick={() => choose(i)}
                      aria-current={index === i ? "step" : undefined}
                      className={"flex w-full items-center gap-3 rounded-xl p-3 text-left text-sm transition-colors " +
                        (index === i ? "bg-[#EAF5EC] font-bold text-[#165C3D] ring-1 ring-[#9CC5A5]" :
                        "hover:bg-[#FFF3E3]")}>
                      <span className={"grid h-8 w-8 flex-none place-items-center rounded-full text-xs font-bold " +
                        (completed(progress,item.slug) ? "bg-[#227A49] text-white" :
                        index === i ? "bg-[#D7E8D9] text-[#165C3D]" : "bg-[#F8EDE0] text-[#675B51]")}>
                        {completed(progress,item.slug) ? "✓" : i + 1}
                      </span>
                      <span className="min-w-0 flex-1">{item.title}</span>
                    </button>
                  ))}
                </div>
              </section>
            ))}
            <div className="mt-6 rounded-xl bg-[#FFF3E3] p-4 text-xs leading-5">
              <strong>Private pilot</strong>
              <p className="mt-1">Only your authorized Aspectus account can access this course. It does not affect other learners' modules or progress.</p>
            </div>
          </aside>

          <main className="min-w-0 overflow-hidden rounded-3xl border border-[#EADFD3] bg-white">
            <div className="border-b border-[#EADFD3] p-6 md:p-8">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="text-xs font-extrabold uppercase tracking-wide text-[#257348]">{mod.section} · Module {index + 1} of 12</p>
                <p className="text-xs text-[#6B6466]">{mod.minutes} minutes · {completed(progress,mod.slug) ? "Passed" : "In progress"}</p>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight">{mod.title}</h2>
              <p className="mt-3 text-base leading-7 text-[#625C57]">{mod.summary}</p>
              <div className="mt-5 rounded-2xl bg-[#F6F8F3] p-5">
                <h3 className="text-sm font-extrabold text-[#165C3D]">By the end, you should be able to:</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">
                  {mod.outcomes.map(o => <li key={o}>{o}</li>)}
                </ul>
              </div>
            </div>

            <div className="border-b border-[#EADFD3] p-4 md:px-8">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {steps.map((title,i) => (
                  <button key={i} type="button" onClick={() => { setStep(i); setErrorMessage(""); setNotice(""); }}
                    className={"flex min-w-[120px] flex-1 flex-col rounded-xl px-3 py-3 text-left text-xs " +
                      (step === i ? "bg-[#165C3D] font-bold text-white" : "bg-[#F7F1EA] text-[#5F554B] hover:bg-[#F1E6DA]")}>
                    <span className="font-extrabold">{i + 1} / {steps.length}</span>
                    <span className="mt-1 line-clamp-2">{title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="min-h-[410px] space-y-5 p-6 md:p-8">
              {step < mod.lessons.length && (() => {
                const lesson = mod.lessons[step];
                return (
                  <article className="space-y-5">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-[#A76C28]">Learn · Unit {step+1}</p>
                    <h3 className="text-2xl font-extrabold">{lesson.title}</h3>
                    {lesson.paragraphs.map((paragraph,i) => <p key={i} className="max-w-3xl text-base leading-8 text-[#48413D]">{paragraph}</p>)}
                    <div className="rounded-2xl border border-[#E2EADF] bg-[#F7FBF6] p-5">
                      <p className="font-extrabold text-[#165C3D]">Remember these points</p>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7">
                        {lesson.bullets.map(b => <li key={b}>{b}</li>)}
                      </ul>
                    </div>
                    {lesson.takeaway && <p className="rounded-xl border-l-4 border-[#EAA95B] bg-[#FFF7E9] p-4 text-sm leading-7"><strong>Key takeaway:</strong> {lesson.takeaway}</p>}
                  </article>
                );
              })()}

              {step === mod.lessons.length && (
                <article className="space-y-5">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#A76C28]">Apply · Practical scenario</p>
                  <h3 className="text-2xl font-extrabold">{mod.scenario.title}</h3>
                  <div className="rounded-2xl bg-[#FFF3E3] p-5">
                    <p className="text-sm font-extrabold">The situation</p>
                    <p className="mt-2 text-base leading-8">{mod.scenario.context}</p>
                  </div>
                  <label htmlFor="foundation-response" className="block font-extrabold">Your response</label>
                  <p className="text-sm leading-7 text-[#625C57]">{mod.scenario.question}</p>
                  <textarea id="foundation-response" rows={8} value={responseDraft}
                    onChange={e => {
                      const value = e.target.value;
                      setDrafts(old => ({ ...old, [mod.slug]: value }));
                      setNotice("");
                    }}
                    placeholder="Explain what you would do and why, using the company documents and good professional judgment."
                    className="w-full resize-y rounded-xl border border-[#D9CEC3] p-4 text-base leading-7 focus:border-[#257348] focus:outline-none focus:ring-2 focus:ring-[#C5E4D2]" />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#6B6466]">{responseDraft.trim().length} characters · minimum {responseMin}</span>
                    <button type="button" onClick={saveScenario} disabled={busy || responseDraft.trim().length < responseMin}
                      className="rounded-xl bg-[#165C3D] px-5 py-3 text-sm font-bold text-white disabled:opacity-40">
                      {busy ? "Saving…" : "Save scenario response"}
                    </button>
                  </div>
                  {saved?.response && (
                    <p className="rounded-lg bg-[#F0F8F1] px-4 py-3 text-sm text-[#165C3D]">✓ A scenario response is saved for this module. You can edit and save it again.</p>
                  )}
                  <details className="rounded-xl border border-[#EADFD3] p-4">
                    <summary className="cursor-pointer font-extrabold text-sm">Show an example approach (for self-review)</summary>
                    <p className="mt-3 text-sm leading-7">{mod.scenario.example}</p>
                  </details>
                </article>
              )}

              {step === mod.lessons.length + 1 && (
                <article className="space-y-5">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#A76C28]">Check · 5 questions</p>
                  <h3 className="text-2xl font-extrabold">Test your understanding</h3>
                  <p className="text-sm leading-7 text-[#625C57]">Answer all five questions. You need at least four correct (80%) to pass. Attempts are unlimited, and the highest score is retained. Save your scenario response before submitting.</p>
                  {!saved?.response && <p className="rounded-xl bg-[#FFF3E3] p-4 text-sm font-semibold">First, open “Apply it” and save your written scenario response.</p>}
                  {mod.questions.map((q,i) => {
                    const review = moduleResult?.review[i];
                    return (
                      <fieldset key={i} className="rounded-2xl border border-[#EADFD3] p-5">
                        <legend className="px-2 text-sm font-extrabold">Question {i + 1}</legend>
                        <p className="mb-4 text-base font-semibold leading-7">{q.prompt}</p>
                        <div className="space-y-2">
                          {q.options.map((option,j) => (
                            <label key={j} className={"flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-6 " +
                              (currentAnswers[i] === j ? "border-[#4A9D67] bg-[#F0F8F1]" : "border-[#EADFD3] hover:bg-[#FFF9F2]")}>
                              <input type="radio" name={"question-" + mod.slug + "-" + i}
                                checked={currentAnswers[i] === j} onChange={() => changeAnswer(i,j)}
                                className="mt-1 accent-[#165C3D]" />
                              <span>{option}</span>
                            </label>
                          ))}
                        </div>
                        {review && <div className={"mt-4 rounded-xl p-4 text-sm leading-7 " +
                          (review.correct === review.selected ? "bg-[#F0F8F1] text-[#165C3D]" : "bg-[#FFF3E3]")}>
                          <strong>{review.correct === review.selected ? "Correct." : "Review this answer."}</strong>{" "}
                          {review.explanation}
                          {review.correct !== review.selected && <p className="mt-1 font-semibold">Correct answer: {q.options[review.correct]}</p>}
                        </div>}
                      </fieldset>
                    );
                  })}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#6B6466]">Previous attempts: {saved?.attempts ?? 0}</p>
                    <button type="button" onClick={gradeAssessment}
                      disabled={busy || !saved?.response || currentAnswers.length !== mod.questions.length || currentAnswers.some(a => a < 0)}
                      className="rounded-xl bg-[#165C3D] px-6 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">
                      {busy ? "Grading…" : moduleResult ? "Submit another attempt" : "Submit assessment"}
                    </button>
                  </div>
                  {moduleResult && (
                    <div role="status" className={"rounded-2xl border p-6 " + (moduleResult.passed ? "border-[#96CEA8] bg-[#EDF9F0]" : "border-[#F1D2A8] bg-[#FFF3E3]")}>
                      <p className="text-3xl font-black">{moduleResult.score}%</p>
                      <p className="mt-1 text-lg font-extrabold">{moduleResult.passed ? "Module passed!" : "Review and try again"}</p>
                      <p className="mt-2 text-sm">{moduleResult.correctCount} of {moduleResult.questionCount} correct. Your result is saved.</p>
                      {moduleResult.passed && index < modules.length-1 && (
                        <button onClick={() => choose(index+1)} className="mt-4 rounded-xl bg-[#165C3D] px-5 py-3 text-sm font-bold text-white">Continue to module {index+2} →</button>
                      )}
                    </div>
                  )}
                </article>
              )}

              {errorMessage && <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-semibold text-red-700">{errorMessage}</div>}
              {notice && <div role="status" className="rounded-xl border border-[#B8E6CB] bg-[#F0F9F2] p-4 text-sm text-[#165C3D]">{notice}</div>}

              <div className="mt-7 border-t border-[#EADFD3] pt-5">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-wide text-[#746C63]">Reference documents</p>
                <ul className="space-y-1 text-xs leading-5 text-[#625C57]">
                  {mod.sources.map(s => <li key={s}>• {s}</li>)}
                </ul>
                <p className="mt-2 text-xs text-[#7E7267]">Based on the Aspectus files supplied for this pilot. Use current approved company policies, datasheets and prices for operational decisions.</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EADFD3] pt-6">
                <button type="button"
                  disabled={step === 0}
                  onClick={() => {setStep(s => Math.max(0,s-1));setErrorMessage("");setNotice("");}}
                  className="rounded-xl border border-[#E0D1C3] px-5 py-3 text-sm font-bold disabled:opacity-40">← Previous unit</button>
                <span className="text-sm text-[#6B6466]">Step {step + 1} / {steps.length}</span>
                {step < steps.length-1 ?
                  <button type="button" onClick={() => {setStep(s=>Math.min(steps.length-1,s+1));setErrorMessage("");setNotice("");}}
                    className="rounded-xl bg-[#165C3D] px-5 py-3 text-sm font-bold text-white">Next unit →</button>
                  : <button type="button" onClick={() => choose(Math.min(index+1,modules.length-1))}
                      disabled={index===modules.length-1}
                      className="rounded-xl border border-[#D9CEC3] px-5 py-3 text-sm font-bold disabled:opacity-40">Next module →</button>}
              </div>
            </div>
          </main>
        </div>
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EADFD3] pt-6 text-xs text-[#756B61]">
          <span>Aspectus Foundations · Private pilot for fridahmunji@gmail.com</span>
          <button type="button" className="underline" onClick={() => setShowGuide(v => !v)}>{showGuide ? "Hide" : "View"} learning notes</button>
          {showGuide && <div className="w-full rounded-xl bg-white p-4 text-sm leading-7">
            The course is introductory. It does not confer technical authorization, replace the employee handbook, or establish a current equipment quote.
            Your written answers and quiz results are stored in a separate private Foundations table. Existing employee learning records are not changed.
          </div>}
        </footer>
      </div>
    </div>
  );
}
