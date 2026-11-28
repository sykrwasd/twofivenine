import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { COURSES, getCourse } from "@/courses";
import TermsList from "@/components/TermsList";

type P = PageProps<"/[subject]/terms">;

export function generateStaticParams() {
  return Object.values(COURSES).map((c) => ({ subject: c.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const course = getCourse((await params).subject);
  return { title: course ? `Key terms · ${course.code}` : "Key terms" };
}

export default function TermsPage({ params }: P) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-16" />}>
      <Terms params={params} />
    </Suspense>
  );
}

async function Terms({ params }: Pick<P, "params">) {
  const course = getCourse((await params).subject);
  if (!course) notFound();
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <Link href={`/${course.slug}`} className="text-sm font-medium text-muted transition hover:text-accent">
        &larr; {course.code}
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Key terms</h1>
      <p className="mt-2 text-[15px] text-muted">Every term from the {course.code} slides, with a one-line meaning.</p>
      <TermsList terms={course.terms} chapters={course.chapters.map((c) => ({ n: c.n, title: c.title }))} />
    </main>
  );
}
