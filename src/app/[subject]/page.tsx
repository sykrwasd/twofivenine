import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCourse } from "@/courses";
import type { Course } from "@/courses/types";
import { SUBJECTS, findSubject, slug } from "@/data/subjects";
import { DURATION_MINUTES, PASS_MARK, SECTIONS, TOTAL_POINTS, examsFor } from "@/lib/exams";
import ExamCardStatus from "@/components/ExamCardStatus";
import Progress from "@/components/Progress";

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ subject: slug(s.code) }));
}

export async function generateMetadata({ params }: PageProps<"/[subject]">): Promise<Metadata> {
  const subject = findSubject((await params).subject);
  return { title: subject ? `${subject.code} · TWOFIVENINE` : "TWOFIVENINE" };
}

export default function SubjectPage({ params }: PageProps<"/[subject]">) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16" />}>
      <SubjectContent params={params} />
    </Suspense>
  );
}

async function SubjectContent({ params }: Pick<PageProps<"/[subject]">, "params">) {
  const s = (await params).subject;
  const subject = findSubject(s);
  if (!subject) notFound();
  const course = getCourse(s);

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="mb-10">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
          Subject{course ? ` · ${course.chapters.length} chapters` : ""}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{subject.code}</h1>
        {subject.name && <p className="mt-2 text-[15px] text-muted">{subject.name}</p>}
        {course && <p className="mt-1 text-xs text-muted">Lecturers: {course.lecturers}</p>}
      </header>

      {course ? (
        <CourseHome course={course} />
      ) : (
        <section className="rounded-2xl border border-dashed border-line bg-surface p-8 text-center sm:p-12">
          <p className="text-sm font-semibold">No content yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Notes and mock tests for {subject.code} will appear here once the lecture slides are added.
          </p>
        </section>
      )}
    </main>
  );
}

function CourseHome({ course }: { course: Course }) {
  const exams = examsFor(course);
  const base = `/${course.slug}`;

  return (
    <div className="space-y-10">
      <Progress subject={course.slug} bankSize={course.mcq.length + course.tf.length} />

      <section>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">Chapter notes</h2>
          <Link href={`${base}/terms`} className="text-sm font-medium text-muted transition hover:text-accent">
            Key terms ({course.terms.length}) →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {course.chapters.map((c) => (
            <Link key={c.n} href={`${base}/notes/${c.n}`} className="flex gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-accent">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-sm font-semibold text-accent">{c.n}</span>
              <span className="min-w-0">
                <span className="block font-semibold tracking-tight">{c.title}</span>
                <span className="mt-1 line-clamp-2 block text-xs text-muted">{c.summary}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <h2 className="mb-4 text-sm font-semibold tracking-wide text-muted uppercase">Paper structure</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {SECTIONS.map((s) => (
            <div key={s.label} className="rounded-xl border border-line bg-surface-2 px-4 py-3">
              <p className="text-[13px] font-medium">{s.label}</p>
              <p className="mt-1 text-xs text-muted">
                {s.count} questions · {s.pts} pts each
              </p>
              <p className="mt-1 text-xs text-muted">{s.hint}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">
          Theory and concept questions only, no calculations. Scored out of {TOTAL_POINTS}, pass mark {PASS_MARK}. Real exam: {DURATION_MINUTES}-minute
          timer, answers revealed on submit. Practice: untimed, and each answer is shown as soon as you pick it.
        </p>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">Mock papers</h2>
          <Link href={`${base}/history`} className="text-sm font-medium text-muted transition hover:text-accent">
            Previous tries →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {exams.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:border-accent hover:shadow-[0_1px_20px_-6px_rgba(0,0,0,0.25)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-base font-semibold text-white">{exam.id}</div>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{exam.title.replace(/^Paper \w: /, "")}</h3>
                  <p className="mt-1 text-sm text-muted">{exam.description}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <ExamCardStatus examKey={exam.key} />
                  <ExamCardStatus examKey={exam.key} mode="practice" />
                </div>
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line pt-4 text-xs text-muted">
                <span>{exam.questions.length} questions</span>
                <span>Ch {exam.chapters.length === course.chapters.length ? `1–${course.chapters.length}` : exam.chapters.join(", ")}</span>
                <div className="ml-auto flex gap-2">
                  <Link
                    href={`${base}/exam/${exam.id.toLowerCase()}/practice`}
                    className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-[13px] font-semibold text-foreground transition hover:border-accent"
                  >
                    Practice
                  </Link>
                  <Link
                    href={`${base}/exam/${exam.id.toLowerCase()}`}
                    className="rounded-lg bg-accent px-3 py-1.5 text-[13px] font-semibold text-white transition hover:opacity-90"
                  >
                    Real · {DURATION_MINUTES} min
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-xs text-muted">
        Unofficial study material built from the {course.code} lecture slides. If anything here disagrees with the slides or your lecturer, they win.
      </footer>
    </div>
  );
}
