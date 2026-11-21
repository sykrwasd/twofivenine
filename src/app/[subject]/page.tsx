import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SUBJECTS, findSubject, slug } from "@/data/subjects";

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
  const subject = findSubject((await params).subject);
  if (!subject) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="mb-10">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
          Subject
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{subject.code}</h1>
        {subject.name && <p className="mt-2 text-[15px] text-muted">{subject.name}</p>}
      </header>

      <section className="rounded-2xl border border-dashed border-line bg-surface p-8 text-center sm:p-12">
        <p className="text-sm font-semibold">No content yet</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Notes and mock tests for {subject.code} will appear here once the lecture slides are added.
        </p>
      </section>
    </main>
  );
}
