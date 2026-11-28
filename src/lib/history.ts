import type { Mode } from "./exams";

// Answered questions, kept in this browser only (no database). Drives the progress stats.

/** One answered question, recorded on submit (real) or on check (practice). */
export type AnswerRecord = { subject: string; examKey: string; questionN: number; mode: Mode; correct: boolean };

export type AnswerStats = {
  total: number;
  correct: number;
  uniqueQuestions: number;
  practiceTotal: number;
  practiceCorrect: number;
  realTotal: number;
  realCorrect: number;
};

const ANSWERS_KEY = "twofivenine:answers";
const EVENT = "twofivenine:progress";
const MAX_ANSWERS = 5000;

function readList<T>(k: string): T[] {
  try {
    const raw = window.localStorage.getItem(k);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeList(k: string, v: unknown[]) {
  try {
    window.localStorage.setItem(k, JSON.stringify(v));
  } catch {
    // Not remembered in private mode; nothing else to do.
  }
}

// Cached per subject so useSyncExternalStore sees a stable object until something is written.
const statsCache = new Map<string, AnswerStats>();

export function recordAnswers(records: AnswerRecord[]) {
  if (records.length === 0) return;
  writeList(ANSWERS_KEY, [...readList<AnswerRecord>(ANSWERS_KEY), ...records].slice(-MAX_ANSWERS));
  statsCache.clear();
  window.dispatchEvent(new Event(EVENT));
}

export function readStats(subject: string): AnswerStats {
  const hit = statsCache.get(subject);
  if (hit) return hit;
  const list = readList<AnswerRecord>(ANSWERS_KEY).filter((r) => r.subject === subject);
  const count = (f: (r: AnswerRecord) => boolean) => list.filter(f).length;
  const v: AnswerStats = {
    total: list.length,
    correct: count((r) => r.correct),
    uniqueQuestions: new Set(list.map((r) => `${r.examKey}:${r.questionN}`)).size,
    practiceTotal: count((r) => r.mode === "practice"),
    practiceCorrect: count((r) => r.mode === "practice" && r.correct),
    realTotal: count((r) => r.mode === "real"),
    realCorrect: count((r) => r.mode === "real" && r.correct),
  };
  statsCache.set(subject, v);
  return v;
}

export function subscribeProgress(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}
