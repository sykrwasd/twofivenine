"use client";

import { useSyncExternalStore } from "react";
import { attemptId, serverSnapshot, storedSnapshot, subscribe } from "@/lib/storage";
import { PASS_MARK, TOTAL_POINTS, type Mode } from "@/lib/exams";

/** Last score or "in progress" badge for one paper, read from this browser. */
export default function ExamCardStatus({ examKey, mode = "real" }: { examKey: string; mode?: Mode }) {
  const saved = useSyncExternalStore(subscribe, () => storedSnapshot(attemptId(examKey, mode)), serverSnapshot);
  const prefix = mode === "practice" ? "Practice · " : "";

  if (saved?.submitted && typeof saved.earned === "number") {
    const passed = saved.earned >= PASS_MARK;
    return (
      <div className={`shrink-0 rounded-lg px-2.5 py-1.5 text-right ${passed ? "bg-ok-soft text-ok" : "bg-bad-soft text-bad"}`}>
        <p className="text-sm font-semibold tabular-nums">
          {saved.earned}
          <span className="text-xs font-normal opacity-70">/{TOTAL_POINTS}</span>
        </p>
        <p className="text-[10px] font-semibold tracking-wide uppercase">
          {prefix}
          {passed ? "Passed" : "Failed"}
        </p>
      </div>
    );
  }

  if (saved && Object.keys(saved.answers).length > 0) {
    return <span className="shrink-0 rounded-lg bg-surface-2 px-2.5 py-1.5 text-[11px] font-medium text-muted">{prefix}In progress</span>;
  }

  return null;
}
