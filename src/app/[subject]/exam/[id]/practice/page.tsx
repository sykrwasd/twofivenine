import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { COURSES, getCourse } from "@/courses";
import { examsFor, getExam } from "@/lib/exams";
import ExamRunner from "@/components/ExamRunner";

type P = PageProps<"/[subject]/exam/[id]/practice">;

export function generateStaticParams() {
  return Object.values(COURSES).flatMap((c) => examsFor(c).map((e) => ({ subject: c.slug, id: e.id.toLowerCase() })));
}

async function find(params: P["params"]) {
  const { subject, id } = await params;
  const course = getCourse(subject);
  return course ? getExam(course, id) : undefined;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const exam = await find(params);
  return { title: exam ? `${exam.title} (Practice) · ${exam.subject.toUpperCase()}` : "Paper not found" };
}

export default function PracticePage({ params }: P) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-3xl px-5 py-20 text-sm text-muted">Loading...</main>}>
      <Runner params={params} />
    </Suspense>
  );
}

async function Runner({ params }: Pick<P, "params">) {
  const exam = await find(params);
  if (!exam) notFound();
  return <ExamRunner exam={exam} mode="practice" />;
}
