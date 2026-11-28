"use client";

import type { Question, Response } from "@/lib/exams";
import { isCorrect, pointsFor, sectionForType } from "@/lib/exams";
import { questionReportUrl } from "@/data/site";

type Props = {
  question: Question;
  response: Response | undefined;
  onChange: (r: Response) => void;
  /** Review mode locks the options and reveals the answer and explanation. */
  review?: boolean;
  /** Subject code and paper title, for the "Report this question" link. */
  source?: { subject: string; paper: string };
};

const PROMPT: Record<Question["type"], string> = {
  mcq: "Choose the best answer.",
  tf: "Is this statement true or false?",
};

export default function QuestionView({ question: q, response, onChange, review = false, source }: Props) {
  const section = sectionForType(q.type);
  const picked = response ?? [];
  const got = isCorrect(q, response);

  return (
    <article className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-wide uppercase">
        <span className="rounded-md bg-accent-soft px-2 py-1 text-accent">Q{q.n}</span>
        <span className="rounded-md bg-surface-2 px-2 py-1 text-muted">{section.label}</span>
        <span className="rounded-md bg-surface-2 px-2 py-1 text-muted">Ch {q.ch}</span>
        <span className="rounded-md bg-surface-2 px-2 py-1 text-muted">{pointsFor(q.type)} pts</span>
        {review && (
          <span className={`ml-auto rounded-md px-2 py-1 ${got ? "bg-ok-soft text-ok" : "bg-bad-soft text-bad"}`}>
            {got ? "Correct" : picked.length ? "Incorrect" : "Blank"}
          </span>
        )}
      </div>

      <p className="text-sm text-muted">{PROMPT[q.type]}</p>
      <h2 className="mt-3 text-lg leading-relaxed font-medium text-balance">{q.text}</h2>

      <ul className={`mt-5 grid gap-2.5 ${q.type === "tf" ? "sm:grid-cols-2" : ""}`}>
        {q.options.map((o) => {
          const chosen = picked.includes(o.key);
          const isRight = o.key === q.answer;

          let tone = "border-line bg-surface-2 hover:border-accent";
          if (review) {
            if (isRight) tone = "border-ok bg-ok-soft";
            else if (chosen) tone = "border-bad bg-bad-soft";
            else tone = "border-line bg-surface-2";
          } else if (chosen) {
            tone = "border-accent bg-accent-soft";
          }

          return (
            <li key={o.key}>
              <button
                type="button"
                onClick={() => !review && onChange([o.key])}
                disabled={review}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${tone} ${
                  review ? "cursor-default" : "cursor-pointer"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    review && isRight
                      ? "bg-ok text-white"
                      : review && chosen
                        ? "bg-bad text-white"
                        : chosen
                          ? "bg-accent text-white"
                          : "bg-surface text-muted ring-1 ring-line"
                  }`}
                >
                  {o.key}
                </span>
                <span className="min-w-0 flex-1 break-words">{o.text}</span>
                {review && chosen && (
                  <span className="text-[10px] font-semibold tracking-wide text-muted uppercase">Your pick</span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {review && (
        <div className={`mt-5 rounded-xl border p-4 ${got ? "border-ok bg-ok-soft" : "border-bad bg-bad-soft"}`}>
          <p className={`mb-1.5 text-[11px] font-semibold tracking-wide uppercase ${got ? "text-ok" : "text-bad"}`}>
            {got ? "Correct · Explanation" : picked.length ? "Incorrect · Explanation" : "Not answered · Explanation"}
          </p>
          <p className="text-sm leading-relaxed whitespace-pre-line">{q.explanation}</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>
              Chapter {q.ch}
              {q.slide ? ` · slide ${q.slide}` : ""}
            </span>
            {source && (
              <a
                href={questionReportUrl(source.subject, `${source.paper}, Q${q.n}`, q.text)}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline-offset-2 hover:text-foreground hover:underline"
              >
                Report this question
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
