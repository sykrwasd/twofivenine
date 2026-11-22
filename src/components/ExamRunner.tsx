"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  DURATION_MINUTES,
  PASS_MARK,
  SECTIONS,
  TOTAL_POINTS,
  generateQuestionOrder,
  generateShuffleMap,
  grade,
  isAnswered,
  isCorrect,
  orderQuestions,
  shuffleExam,
  type Exam,
  type Mode,
  type Question,
  type Response,
} from "@/lib/exams";
import { activeSnapshot, attemptId, clear, save, serverSnapshot, subscribe, type Saved } from "@/lib/storage";
import { appendHistory, recordAnswers } from "@/lib/history";
import QuestionView from "@/components/QuestionView";

const DURATION_MS = DURATION_MINUTES * 60 * 1000;

function clock(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

const btn = "cursor-pointer rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold transition hover:border-accent";
const primary = "cursor-pointer rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-white transition hover:opacity-90";

export default function ExamRunner({ exam, mode = "real" }: { exam: Exam; mode?: Mode }) {
  const practice = mode === "practice";
  const storeId = attemptId(exam.key, mode);
  const home = `/${exam.subject}`;

  const [index, setIndex] = useState(0);
  // 0 until the first tick: reading the clock during prerender isn't allowed.
  const [now, setNow] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // A previous attempt restored from localStorage, or a fresh timed one.
  // Null on the server and during hydration, so the markup stays in sync.
  const restored = useSyncExternalStore(subscribe, () => activeSnapshot(exam, storeId), serverSnapshot);
  const [edited, setEdited] = useState<Saved | null>(null);
  const state = edited ?? restored;

  const shuffledExam = useMemo(() => shuffleExam(exam, state?.shuffle ?? {}), [exam, state?.shuffle]);
  const orderedQuestions = useMemo(() => orderQuestions(shuffledExam, state?.questionOrder ?? []), [shuffledExam, state?.questionOrder]);
  const nToIndex = useMemo(() => new Map(orderedQuestions.map((q, i) => [q.n, i])), [orderedQuestions]);

  const update = useCallback(
    (fn: (prev: Saved) => Saved) => setEdited((prev) => fn(prev ?? activeSnapshot(exam, storeId))),
    [exam, storeId],
  );

  useEffect(() => {
    if (state) save(storeId, state);
  }, [storeId, state]);

  const startedAt = state?.startedAt ?? null;
  const remaining = startedAt != null && now > 0 ? startedAt + DURATION_MS - now : DURATION_MS;

  const submit = useCallback(() => {
    if (!state || state.submitted) return;
    // Computed outside the state updater: updaters must stay pure, and
    // recording history is a side effect that should happen exactly once.
    const result = grade(shuffledExam, state.answers);
    appendHistory({
      subject: exam.subject,
      examKey: exam.key,
      examTitle: exam.title,
      submittedAt: new Date().toISOString(),
      earned: result.earned,
      correct: result.correct,
      answered: result.answered,
      total: shuffledExam.questions.length,
      mode,
    });
    recordAnswers(
      shuffledExam.questions
        .filter((q) => isAnswered(q, state.answers[q.n]) && !state.checked.includes(q.n))
        .map((q) => ({ subject: exam.subject, examKey: exam.key, questionN: q.n, mode, correct: isCorrect(q, state.answers[q.n]) })),
    );
    update((s) => ({ ...s, submitted: true, earned: result.earned }));
    setConfirming(false);
    window.scrollTo({ top: 0 });
  }, [state, exam, mode, shuffledExam, update]);

  // Tick the countdown and hand the paper in when time runs out. Practice is untimed.
  useEffect(() => {
    if (practice || !state || state.submitted || state.startedAt == null) return;
    const deadline = state.startedAt + DURATION_MS;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= deadline) submit();
    }, 1000);
    return () => window.clearInterval(id);
  }, [practice, state, submit]);

  // Practice mode: one click is the whole answer, so reveal (and lock) it at once.
  const answer = useCallback(
    (q: Question, r: Response) => {
      if (!state || state.submitted || (practice && state.checked.includes(q.n))) return;
      if (practice) recordAnswers([{ subject: exam.subject, examKey: exam.key, questionN: q.n, mode, correct: isCorrect(q, r) }]);
      update((s) => ({
        ...s,
        answers: { ...s.answers, [q.n]: r },
        checked: practice && !s.checked.includes(q.n) ? [...s.checked, q.n] : s.checked,
      }));
    },
    [state, practice, exam, mode, update],
  );

  const retake = useCallback(() => {
    clear(storeId);
    setEdited({
      answers: {},
      submitted: false,
      startedAt: Date.now(),
      earned: undefined,
      shuffle: generateShuffleMap(exam),
      questionOrder: generateQuestionOrder(exam),
      checked: [],
    });
    setIndex(0);
    setNow(Date.now());
    window.scrollTo({ top: 0 });
  }, [exam, storeId]);

  const answers = useMemo(() => state?.answers ?? {}, [state]);
  const submitted = state?.submitted ?? false;
  const result = useMemo(() => (submitted ? grade(shuffledExam, answers) : null), [submitted, shuffledExam, answers]);
  const answeredCount = shuffledExam.questions.filter((q) => isAnswered(q, answers[q.n])).length;
  const checked = useMemo(() => new Set(state?.checked ?? []), [state]);
  const checkedCorrect = shuffledExam.questions.filter((q) => checked.has(q.n) && isCorrect(q, answers[q.n])).length;

  // Arrow keys step between questions.
  useEffect(() => {
    if (submitted) return;
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT")) return;
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
      if (e.key === "ArrowRight") setIndex((i) => Math.min(orderedQuestions.length - 1, i + 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [submitted, orderedQuestions.length]);

  if (!state) return <main className="mx-auto max-w-3xl px-5 py-20 text-sm text-muted">Loading {exam.title}...</main>;

  const q = orderedQuestions[index];
  const total = shuffledExam.questions.length;

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href={home} className="text-sm font-medium text-muted transition hover:text-accent">
            &larr; <span className="hidden sm:inline">All papers</span>
          </Link>
          <span className="hidden min-w-0 truncate text-sm font-semibold md:block">{exam.title}</span>
          <span
            className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${
              practice ? "bg-ok-soft text-ok" : "bg-accent-soft text-accent"
            }`}
          >
            {practice ? "Practice" : "Real exam"}
          </span>

          <div className="ml-auto flex shrink-0 items-center gap-3">
            {!submitted &&
              (practice ? (
                <span className="text-xs text-muted tabular-nums">
                  <span className="font-semibold text-ok">{checkedCorrect}</span>/{checked.size} correct
                </span>
              ) : (
                <>
                  <span className="hidden text-xs text-muted tabular-nums sm:inline">
                    {answeredCount}/{total} answered
                  </span>
                  <span
                    className={`rounded-lg px-2.5 py-1 text-sm font-semibold tabular-nums ${
                      remaining < 5 * 60 * 1000 ? "bg-bad-soft text-bad" : "bg-surface-2 text-foreground"
                    }`}
                  >
                    {clock(remaining)}
                  </span>
                </>
              ))}
            <button type="button" onClick={submitted ? retake : () => setConfirming(true)} className={primary}>
              {submitted ? "Retake" : practice ? "Finish" : "Submit"}
            </button>
          </div>
        </div>
      </header>

      {submitted && result ? (
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
          <section className={`rounded-2xl border p-6 sm:p-8 ${result.passed ? "border-ok bg-ok-soft" : "border-bad bg-bad-soft"}`}>
            <p className="text-[11px] font-semibold tracking-wide uppercase opacity-70">
              {exam.title} &middot; {practice ? "Practice result" : "Result"}
            </p>
            <p className="mt-2 text-5xl font-semibold tabular-nums">
              {result.earned}
              <span className="text-2xl opacity-60">/{TOTAL_POINTS}</span>
            </p>
            <p className={`mt-2 text-lg font-semibold ${result.passed ? "text-ok" : "text-bad"}`}>
              {result.passed ? "Passed" : "Did not pass"} &middot; pass mark {PASS_MARK}
            </p>
            <p className="mt-1 text-sm opacity-70">
              {result.correct} of {total} correct ({Math.round((result.correct / total) * 100)}%) &middot; {total - result.answered} left blank
            </p>
          </section>

          <section className="mt-6 grid gap-3 sm:grid-cols-2">
            {result.sections.map((s) => (
              <div key={s.label} className="rounded-xl border border-line bg-surface p-4">
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-medium">{s.label}</p>
                  <p className="text-sm font-semibold tabular-nums">
                    {s.earned}
                    <span className="text-xs text-muted">/{s.possible}</span>
                  </p>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${(s.earned / s.possible) * 100}%` }} />
                </div>
                <p className="mt-2 text-xs text-muted">
                  {s.correct}/{s.total} correct
                </p>
              </div>
            ))}
          </section>

          <h2 className="mt-10 mb-4 text-sm font-semibold tracking-wide text-muted uppercase">Review all answers</h2>
          <div className="space-y-4">
            {orderedQuestions.map((question) => (
              <QuestionView key={question.n} question={question} response={answers[question.n]} onChange={() => {}} review />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={retake} className="cursor-pointer rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90">
              Retake {exam.title}
            </button>
            <Link href={home} className={btn}>
              Try another paper
            </Link>
          </div>
        </main>
      ) : (
        <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6 sm:px-6 sm:py-10">
          <main className="min-w-0 flex-1 space-y-4">
            <QuestionView question={q} response={answers[q.n]} onChange={(r) => answer(q, r)} review={practice && checked.has(q.n)} />

            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0} className={`${btn} disabled:cursor-not-allowed disabled:opacity-40`}>
                &larr; <span className="hidden sm:inline">Previous</span>
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => Math.min(orderedQuestions.length - 1, i + 1))}
                disabled={index === orderedQuestions.length - 1}
                className={`${btn} disabled:cursor-not-allowed disabled:opacity-40`}
              >
                <span className="hidden sm:inline">Next</span> &rarr;
              </button>
              <span className="ml-auto text-xs text-muted tabular-nums">
                {index + 1} / {orderedQuestions.length}
              </span>
              <button type="button" onClick={() => setPaletteOpen((v) => !v)} className={`${btn} px-3 xl:hidden`}>
                Grid
              </button>
            </div>

            {paletteOpen && (
              <div className="xl:hidden">
                <Palette
                  questions={orderedQuestions}
                  nToIndex={nToIndex}
                  answers={answers}
                  revealed={practice ? checked : undefined}
                  index={index}
                  onPick={(i) => {
                    setIndex(i);
                    setPaletteOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
              </div>
            )}
          </main>

          <aside className="hidden w-64 shrink-0 xl:block">
            <div className="sticky top-20">
              <Palette questions={orderedQuestions} nToIndex={nToIndex} answers={answers} revealed={practice ? checked : undefined} index={index} onPick={setIndex} />
            </div>
          </aside>
        </div>
      )}

      {confirming && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-5">
          <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-6">
            <h3 className="text-lg font-semibold">{practice ? "Finish this practice?" : "Submit this paper?"}</h3>
            <p className="mt-2 text-sm text-muted">
              You have answered {answeredCount} of {total} questions.{" "}
              {practice ? "Finishing scores the paper and shows every answer." : "Submitting shows every answer with an explanation."}
            </p>
            <div className="mt-5 flex gap-3">
              <button type="button" onClick={submit} className="flex-1 cursor-pointer rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90">
                {practice ? "Finish" : "Submit"}
              </button>
              <button type="button" onClick={() => setConfirming(false)} className={`flex-1 ${btn}`}>
                Keep going
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Palette({
  questions,
  nToIndex,
  answers,
  index,
  onPick,
  revealed,
}: {
  questions: Question[];
  nToIndex: Map<number, number>;
  answers: Record<number, Response>;
  index: number;
  onPick: (i: number) => void;
  /** Questions whose answer is already shown, coloured right/wrong. */
  revealed?: Set<number>;
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      {SECTIONS.map((s) => (
        <div key={s.label} className="mb-4 last:mb-0">
          <p className="mb-2 text-[10px] font-semibold tracking-wide text-muted uppercase">{s.label}</p>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10 xl:grid-cols-5">
            {questions
              .filter((q) => q.type === s.type)
              .map((q) => {
                const i = nToIndex.get(q.n)!;
                let tone = "bg-surface-2 text-muted";
                if (revealed?.has(q.n)) tone = isCorrect(q, answers[q.n]) ? "bg-ok-soft text-ok" : "bg-bad-soft text-bad";
                else if (isAnswered(q, answers[q.n])) tone = "bg-accent-soft font-semibold text-accent";
                return (
                  <button
                    key={q.n}
                    type="button"
                    onClick={() => onPick(i)}
                    className={`h-8 cursor-pointer rounded-md text-xs tabular-nums transition hover:ring-1 hover:ring-accent ${tone} ${i === index ? "ring-2 ring-accent" : ""}`}
                  >
                    {q.n}
                  </button>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
}
