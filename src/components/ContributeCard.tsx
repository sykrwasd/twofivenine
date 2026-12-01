import Link from "next/link";
import { buildPrompt } from "@/data/prompt";
import { subjectMaterialUrl } from "@/data/site";
import type { Subject } from "@/data/subjects";
import ConsentNote from "./ConsentNote";
import PromptBox from "./PromptBox";

/** Shown on a subject page with no questions yet: a ready-made AI prompt to build it. */
export default function ContributeCard({ subject }: { subject: Subject }) {
  return (
    <section className="rounded-2xl border border-dashed border-accent/50 bg-surface p-6 sm:p-8">
      <p className="text-xs font-semibold tracking-wide text-accent uppercase">No questions yet</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight">Help build {subject.code}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Taking {subject.code}? You can add its notes and quizzes in a few minutes with an AI chat, no coding needed.
      </p>

      <ConsentNote className="mt-5" />

      <ol className="mt-5 space-y-3 text-sm">
        {[
          <>Check that your lecturer is okay with it, then copy the prompt below. It already has {subject.code} filled in.</>,
          <>Open Claude or ChatGPT, attach all your {subject.code} lecture slides, and paste the prompt.</>,
          <>
            Open{" "}
            <a href={subjectMaterialUrl(subject.code, subject.name)} target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
              the GitHub form
            </a>{" "}
            and paste each of the 4 files the AI wrote (chapters, questions, terms, index) into its own box. It gets checked and added to the site.
          </>,
        ].map((step, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent">{i + 1}</span>
            <span className="pt-0.5 text-muted">{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5">
        <PromptBox prompt={buildPrompt(subject)} />
      </div>
      <p className="mt-3 text-xs text-muted">
        Questions are theory and concepts only, straight from the slides.{" "}
        <Link href="/contribute" className="text-accent hover:underline">
          More about contributing
        </Link>
      </p>
    </section>
  );
}
