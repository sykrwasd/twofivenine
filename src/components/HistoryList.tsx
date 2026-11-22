"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { TOTAL_POINTS } from "@/lib/exams";
import { clearProgress, readHistory, subscribeProgress, type HistoryEntry } from "@/lib/history";

const serverHistory = (): HistoryEntry[] | null => null;

/** One subject's finished attempts from this browser, newest first. */
export default function HistoryList({ subject }: { subject: string }) {
  const read = useCallback(() => readHistory(subject), [subject]);
  const history = useSyncExternalStore(subscribeProgress, read, serverHistory);
  const [confirming, setConfirming] = useState(false);

  if (!history) return <p className="mt-2 text-sm text-muted">Loading...</p>;

  return (
    <>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {history.length} attempt{history.length === 1 ? "" : "s"} recorded in this browser, newest first.
        </p>
        {history.length > 0 &&
          (confirming ? (
            <span className="flex items-center gap-2 text-xs">
              <span className="text-muted">Delete this subject&apos;s history and progress?</span>
              <button
                type="button"
                onClick={() => {
                  clearProgress(subject);
                  setConfirming(false);
                }}
                className="cursor-pointer rounded-md bg-bad px-2 py-1 font-semibold text-white"
              >
                Delete
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="cursor-pointer rounded-md border border-line px-2 py-1">
                Cancel
              </button>
            </span>
          ) : (
            <button type="button" onClick={() => setConfirming(true)} className="cursor-pointer text-xs font-medium text-muted transition hover:text-bad">
              Clear history
            </button>
          ))}
      </div>

      {history.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-line bg-surface p-6 text-sm text-muted">No attempts yet. Finish a paper to see it here.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {history.map((h) => (
            <li key={h.id} className={`flex items-center justify-between gap-4 rounded-xl border p-4 ${h.passed ? "border-ok bg-ok-soft" : "border-bad bg-bad-soft"}`}>
              <div className="min-w-0">
                <p className="font-semibold">
                  {h.examTitle}
                  {h.mode === "practice" && (
                    <span className="ml-2 rounded-md bg-surface px-1.5 py-0.5 align-middle text-[10px] font-semibold tracking-wide text-muted uppercase">Practice</span>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {new Date(h.submittedAt).toLocaleString()} &middot; {h.correct}/{h.total} correct &middot; {h.answered - h.correct} wrong &middot;{" "}
                  {h.total - h.answered} blank
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-lg font-semibold tabular-nums">
                  {h.earned}
                  <span className="text-xs font-normal text-muted">/{TOTAL_POINTS}</span>
                </p>
                <p className={`text-[10px] font-semibold tracking-wide uppercase ${h.passed ? "text-ok" : "text-bad"}`}>{h.passed ? "Passed" : "Failed"}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
