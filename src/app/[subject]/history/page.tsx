import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCourse } from "@/courses";
import HistoryList from "@/components/HistoryList";

type P = PageProps<"/[subject]/history">;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const course = getCourse((await params).subject);
  return { title: course ? `Previous tries · ${course.code}` : "Previous tries" };
}

export default function HistoryPage({ params }: P) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16" />}>
      <History params={params} />
    </Suspense>
  );
}

async function History({ params }: Pick<P, "params">) {
  const course = getCourse((await params).subject);
  if (!course) notFound();
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <Link href={`/${course.slug}`} className="text-sm font-medium text-muted transition hover:text-accent">
        &larr; All papers
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Previous tries</h1>
      <HistoryList subject={course.slug} />
    </main>
  );
}
