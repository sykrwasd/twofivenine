import type { Course, Paper } from "@/courses/types";
import { seeded, shuffledWith } from "./random";

export type QuestionType = "mcq" | "tf";

/**
 * "real" is the timed paper with answers hidden until submission;
 * "practice" is untimed and reveals each answer as soon as it is picked.
 */
export type Mode = "real" | "practice";

export type Option = { key: string; text: string };

export type Question = {
  n: number;
  type: QuestionType;
  ch: number;
  /** The question or statement. */
  text: string;
  options: Option[];
  /** Key of the correct option. */
  answer: string;
  explanation: string;
  /** Slide number in the chapter's deck, when known. */
  slide?: number;
};

export type Exam = {
  /** Paper letter, e.g. "A". */
  id: string;
  /** Unique across subjects: "isp560:A". Used for storage and history. */
  key: string;
  subject: string;
  title: string;
  description: string;
  chapters: number[];
  questions: Question[];
};

export const PASS_MARK = 50;
export const TOTAL_POINTS = 100;
export const DURATION_MINUTES = 60;

/** The two parts, in paper order: 30×2 + 20×2 = 100. Theory and concepts only, no calculations. */
export const SECTIONS = [
  { type: "mcq" as const, label: "Multiple choice", count: 30, pts: 2, hint: "Concepts, definitions and comparisons" },
  { type: "tf" as const, label: "True or false", count: 20, pts: 2, hint: "Judge each statement" },
];

export const pointsFor = (type: QuestionType) => SECTIONS.find((s) => s.type === type)!.pts;
export const sectionForType = (type: QuestionType) => SECTIONS.find((s) => s.type === type)!;

export const TF_OPTIONS: Option[] = [
  { key: "A", text: "True" },
  { key: "B", text: "False" },
];

const LABELS = ["A", "B", "C", "D"];

/** `texts[0]` is the correct option. */
function lettered(texts: string[], rand: () => number) {
  const order = shuffledWith(
    texts.map((_, i) => i),
    rand,
  );
  return { options: order.map((t, i) => ({ key: LABELS[i], text: texts[t] })), answer: LABELS[order.indexOf(0)] };
}

function build(course: Course, paper: Paper): Exam {
  const rand = seeded(`${course.slug}:${paper.id}`);
  const inPaper = <T extends { ch: number }>(pool: T[]) => pool.filter((x) => paper.chapters.includes(x.ch));
  const take = <T,>(pool: T[], k: number) => shuffledWith(pool, rand).slice(0, k);
  const count = (t: QuestionType) => sectionForType(t).count;
  const questions: Omit<Question, "n">[] = [];

  for (const m of take(inPaper(course.mcq), count("mcq"))) {
    questions.push({ type: "mcq", ch: m.ch, text: m.q, ...lettered([m.a, ...m.d], rand), explanation: m.why, slide: m.s });
  }

  for (const t of take(inPaper(course.tf), count("tf"))) {
    questions.push({
      type: "tf",
      ch: t.ch,
      text: t.s,
      options: TF_OPTIONS,
      answer: t.t ? "A" : "B",
      explanation: `${t.t ? "True" : "False"}. ${t.why}`,
      slide: t.sl,
    });
  }

  return {
    id: paper.id,
    key: `${course.slug}:${paper.id}`,
    subject: course.slug,
    title: paper.title,
    description: paper.description,
    chapters: paper.chapters,
    questions: questions.map((q, i) => ({ ...q, n: i + 1 })),
  };
}

const cache = new Map<string, Exam[]>();

export function examsFor(course: Course): Exam[] {
  let v = cache.get(course.slug);
  if (!v) {
    v = course.papers.map((p) => build(course, p));
    cache.set(course.slug, v);
  }
  return v;
}

export function getExam(course: Course, id: string): Exam | undefined {
  return examsFor(course).find((e) => e.id.toLowerCase() === id.toLowerCase());
}

// ---------- per-attempt shuffling ----------

/** Per-attempt option order: for each question, the original option keys in display order. */
export type ShuffleMap = Record<number, string[]>;

const shuffled = <T,>(items: T[]) => shuffledWith(items, Math.random);

export function generateShuffleMap(exam: Exam): ShuffleMap {
  const map: ShuffleMap = {};
  for (const q of exam.questions) if (q.type !== "tf") map[q.n] = shuffled(q.options.map((o) => o.key));
  return map;
}

function applyOrder(q: Question, order: string[] | undefined): Question {
  if (!order) return q;
  const options = order.map((k, i) => ({ ...q.options.find((o) => o.key === k)!, key: LABELS[i] }));
  return { ...q, options, answer: LABELS[order.indexOf(q.answer)] };
}

export function shuffleExam(exam: Exam, map: ShuffleMap): Exam {
  return { ...exam, questions: exam.questions.map((q) => applyOrder(q, map[q.n])) };
}

/** Sections stay in paper order; questions are shuffled inside each section. */
export type QuestionOrder = number[];

export function generateQuestionOrder(exam: Exam): QuestionOrder {
  return SECTIONS.flatMap((s) => shuffled(exam.questions.filter((q) => q.type === s.type).map((q) => q.n)));
}

export function orderQuestions(exam: Exam, order: QuestionOrder): Question[] {
  if (order.length !== exam.questions.length) return exam.questions;
  const byN = new Map(exam.questions.map((q) => [q.n, q]));
  return order.map((n) => byN.get(n)!);
}

// ---------- answering and grading ----------

/** A response is the picked option key, kept as a one-item list. */
export type Response = string[];

export const isAnswered = (_q: Question, r: Response | undefined) => Array.isArray(r) && r.length > 0;
export const isCorrect = (q: Question, r: Response | undefined) => isAnswered(q, r) && r![0] === q.answer;

export type Result = {
  earned: number;
  correct: number;
  answered: number;
  passed: boolean;
  sections: { label: string; correct: number; total: number; earned: number; possible: number }[];
};

export function grade(exam: Exam, answers: Record<number, Response>): Result {
  let earned = 0;
  let correct = 0;
  let answered = 0;
  const sections = SECTIONS.map((s) => ({ label: s.label, correct: 0, total: 0, earned: 0, possible: 0 }));

  for (const q of exam.questions) {
    const si = SECTIONS.findIndex((s) => s.type === q.type);
    const pts = pointsFor(q.type);
    sections[si].total += 1;
    sections[si].possible += pts;
    if (isAnswered(q, answers[q.n])) answered += 1;
    if (isCorrect(q, answers[q.n])) {
      correct += 1;
      earned += pts;
      sections[si].correct += 1;
      sections[si].earned += pts;
    }
  }

  // A paper with a short pool may not add up to 100, so scale onto the 100-point scale.
  const possible = sections.reduce((sum, s) => sum + s.possible, 0);
  if (possible > 0 && possible !== TOTAL_POINTS) {
    const scale = TOTAL_POINTS / possible;
    earned = Math.round(earned * scale);
    for (const s of sections) {
      s.earned = Math.round(s.earned * scale);
      s.possible = Math.round(s.possible * scale);
    }
  }

  return { earned, correct, answered, passed: earned >= PASS_MARK, sections: sections.filter((s) => s.total > 0) };
}
