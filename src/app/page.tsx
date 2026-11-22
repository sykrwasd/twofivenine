import Link from "next/link";
import { SUBJECTS, slug } from "@/data/subjects";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="mb-12">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
          CS259 · Study room
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">TWOFIVENINE</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
          Notes and mock tests for each subject, built from the lecture slides. Pick a subject to start.
        </p>
      </header>

      <h2 className="mb-4 text-sm font-semibold tracking-wide text-muted uppercase">Subjects</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {SUBJECTS.map((s) => (
          <Link
            key={s.code}
            href={`/${slug(s.code)}`}
            className="flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:border-accent hover:shadow-[0_1px_20px_-6px_rgba(0,0,0,0.25)]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-xs font-semibold text-white">
              {s.code.slice(-3)}
            </div>
            <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.code}</h3>
            <p className="mt-1 text-sm text-muted">{s.name}</p>
            <div className={`mt-5 border-t border-line pt-4 text-xs ${s.ready ? "font-medium text-accent" : "text-muted"}`}>
              {s.ready ? "Notes, key terms and mock papers" : "No content yet"}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
