import { PASS_MARK, type Mode } from "./exams";

// Finished attempts and answered questions, kept in this browser only (no database).

export type HistoryEntry = {
  id: string;
  subject: string;
  /** Exam key, e.g. "isp560:A". */
  examKey: string;
  examTitle: string;
  submittedAt: string;
  earned: number;
  correct: number;
  answered: number;
  total: number;
  passed: boolean;
  mode: Mode;
};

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

const HISTORY_KEY = "twofivenine:history";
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

// Snapshots are cached per subject so useSyncExternalStore sees a stable object until something is written.
let all: HistoryEntry[] | null = null;
const historyCache = new Map<string, HistoryEntry[]>();
const statsCache = new Map<string, AnswerStats>();

const allHistory = () => (all ??= readList<HistoryEntry>(HISTORY_KEY));

export function readHistory(subject: string): HistoryEntry[] {
  let v = historyCache.get(subject);
  if (!v) {
    v = allHistory().filter((h) => h.subject === subject);
    historyCache.set(subject, v);
  }
  return v;
}

export function appendHistory(entry: Omit<HistoryEntry, "id" | "passed">) {
  const full: HistoryEntry = { ...entry, id: `${entry.submittedAt}-${entry.examKey}-${entry.mode}`, passed: entry.earned >= PASS_MARK };
  all = [full, ...allHistory()];
  historyCache.clear();
  writeList(HISTORY_KEY, all);
  window.dispatchEvent(new Event(EVENT));
}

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

/** Deletes one subject's history and answer log. */
export function clearProgress(subject: string) {
  all = allHistory().filter((h) => h.subject !== subject);
  writeList(HISTORY_KEY, all);
  writeList(
    ANSWERS_KEY,
    readList<AnswerRecord>(ANSWERS_KEY).filter((r) => r.subject !== subject),
  );
  historyCache.clear();
  statsCache.clear();
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeProgress(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}
