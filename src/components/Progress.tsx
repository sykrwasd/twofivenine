"use client";

import { useCallback, useSyncExternalStore } from "react";
import { readStats, subscribeProgress, type AnswerStats } from "@/lib/history";

const pct = (c: number, t: number) => (t === 0 ? 0 : Math.round((c / t) * 100));
const serverStats = (): AnswerStats | null => null;

/** Progress totals for one subject, from this browser's answer log. */
export default function Progress({ subject, bankSize }: { subject: string; bankSize: number }) {
  const read = useCallback(() => readStats(subject), [subject]);
  const stats = useSyncExternalStore(subscribeProgress, read, serverStats);

  if (!stats || stats.total === 0) {
    return (
      <section className="rounded-2xl border border-line bg-surface p-5 text-sm text-muted sm:p-6">
        {stats ? "No answers yet. Start with a Practice paper; your progress shows up here." : "Loading your progress..."}
        <span className="mt-1 block text-xs">Progress is saved in this browser only.</span>
      </section>
    );
  }

  const overall = pct(stats.correct, stats.total);
  const tiles = [
    { label: "Questions answered", value: stats.total.toLocaleString() },
    { label: "Correct", value: stats.correct.toLocaleString() },
    { label: "Wrong", value: (stats.total - stats.correct).toLocaleString() },
    { label: "Paper questions covered", value: `${stats.uniqueQuestions}` },
  ];

  return (
    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">Your progress</h2>
          <p className="mt-2 text-4xl font-semibold tabular-nums">
            {overall}%<span className="ml-2 text-sm font-normal text-muted">correct overall</span>
          </p>
        </div>
        <p className="text-xs text-muted tabular-nums">
          Practice {pct(stats.practiceCorrect, stats.practiceTotal)}% of {stats.practiceTotal} · Real {pct(stats.realCorrect, stats.realTotal)}% of {stats.realTotal}
        </p>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-bad-soft">
        <div className="h-full rounded-full bg-ok" style={{ width: `${overall}%` }} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-xl border border-line bg-surface-2 px-4 py-3">
            <p className="text-xl font-semibold tabular-nums">{t.value}</p>
            <p className="mt-0.5 text-xs text-muted">{t.label}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted">Question bank: {bankSize} theory questions across all chapters.</p>
    </section>
  );
}
