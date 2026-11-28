import Link from "next/link";
import { CURRENT_PART, PARTS, SUBJECTS, slug, type Subject } from "@/data/subjects";

function SubjectCard({ s }: { s: Subject }) {
  return (
    <Link
      href={`/${slug(s.code)}`}
      className="flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:border-accent hover:shadow-[0_1px_20px_-6px_rgba(0,0,0,0.25)]"
    >
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold ${s.ready ? "bg-accent text-white" : "bg-surface-2 text-muted"}`}
      >
        {s.code.slice(-3)}
      </div>
      <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.code}</h3>
      <p className="mt-1 text-sm text-muted">{s.name}</p>
      <div className={`mt-auto pt-5 text-xs ${s.ready ? "font-medium text-accent" : "text-muted"}`}>
        <div className="border-t border-line pt-4">{s.ready ? "Notes, key terms and mock papers" : "No questions yet · contributions welcome"}</div>
      </div>
    </Link>
  );
}

export default function Home() {
  // This semester first, then the other parts in order.
  const ordered = [...PARTS].sort((a, b) => Number(b.part === CURRENT_PART) - Number(a.part === CURRENT_PART) || a.part - b.part);
  const ready = SUBJECTS.filter((s) => s.ready).length;

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="mb-12">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
          CS259 · Study room
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">TWOFIVENINE</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
          Notes and mock tests for each subject, built from the lecture slides. {SUBJECTS.length} core subjects across {PARTS.length} parts;{" "}
          {ready} have content so far.
        </p>
        <p className="mt-2 text-sm text-muted">
          Taking another subject?{" "}
          <Link href="/contribute" className="font-medium text-accent hover:underline">
            Add its questions
          </Link>{" "}
          so the next batch can use them.
        </p>
      </header>

      <div className="space-y-12">
        {ordered.map(({ part, subjects }) => (
          <section key={part}>
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-muted uppercase">
              Part {part}
              {part === CURRENT_PART && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] text-accent">This semester</span>}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map((s) => (
                <SubjectCard key={s.code} s={s} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
