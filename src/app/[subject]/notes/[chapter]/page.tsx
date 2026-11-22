import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { COURSES, getCourse } from "@/courses";
import NoteBlocks from "@/components/NoteBlocks";

type P = PageProps<"/[subject]/notes/[chapter]">;

export function generateStaticParams() {
  return Object.values(COURSES).flatMap((c) => c.chapters.map((ch) => ({ subject: c.slug, chapter: String(ch.n) })));
}

async function find(params: P["params"]) {
  const { subject, chapter } = await params;
  const course = getCourse(subject);
  const ch = course?.chapters.find((c) => String(c.n) === chapter);
  return course && ch ? { course, ch } : null;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const hit = await find(params);
  return { title: hit ? `Ch ${hit.ch.n}: ${hit.ch.title} · ${hit.course.code}` : "Notes" };
}

export default function NotesPage({ params }: P) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16" />}>
      <Notes params={params} />
    </Suspense>
  );
}

async function Notes({ params }: Pick<P, "params">) {
  const hit = await find(params);
  if (!hit) notFound();
  const { course, ch } = hit;
  const base = `/${course.slug}`;
  const prev = course.chapters.find((c) => c.n === ch.n - 1);
  const next = course.chapters.find((c) => c.n === ch.n + 1);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <Link href={base} className="text-sm font-medium text-muted transition hover:text-accent">
        &larr; {course.code}
      </Link>
      <p className="mt-6 text-xs font-semibold tracking-wide text-accent uppercase">Chapter {ch.n}</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{ch.title}</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{ch.summary}</p>
      <p className="mt-2 text-xs text-muted">From: {ch.files.join(", ")}</p>

      <div className="mt-10">
        <NoteBlocks blocks={ch.blocks} />
      </div>

      <nav className="mt-14 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {prev ? (
          <Link href={`${base}/notes/${prev.n}`} className="rounded-xl border border-line bg-surface p-4 transition hover:border-accent">
            <span className="block text-xs text-muted">&larr; Chapter {prev.n}</span>
            <span className="block font-semibold">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`${base}/notes/${next.n}`} className="rounded-xl border border-line bg-surface p-4 text-right transition hover:border-accent">
            <span className="block text-xs text-muted">Chapter {next.n} &rarr;</span>
            <span className="block font-semibold">{next.title}</span>
          </Link>
        )}
      </nav>
    </main>
  );
}
