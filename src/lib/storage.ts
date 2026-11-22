import {
  generateQuestionOrder,
  generateShuffleMap,
  type Exam,
  type Mode,
  type QuestionOrder,
  type Response,
  type ShuffleMap,
} from "./exams";

export type Saved = {
  answers: Record<number, Response>;
  submitted: boolean;
  /** Epoch ms when the attempt began; drives the countdown. */
  startedAt: number | null;
  /** Score out of 100, only present once submitted. */
  earned?: number;
  /** This attempt's option order, reshuffled on every fresh attempt. */
  shuffle: ShuffleMap;
  /** This attempt's question sequence, reshuffled on every fresh attempt. */
  questionOrder: QuestionOrder;
  /** Practice mode: questions whose answer has been revealed (and locked). */
  checked: number[];
};

export const EMPTY: Saved = { answers: {}, submitted: false, startedAt: null, shuffle: {}, questionOrder: [], checked: [] };

/** Real and practice attempts are kept apart so practising never overwrites a real attempt. */
export function attemptId(examKey: string, mode: Mode): string {
  return mode === "practice" ? `${examKey}:practice` : examKey;
}

const key = (id: string) => `twofivenine:exam:${id.toLowerCase()}`;

function read(id: string): Saved {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(key(id));
    if (!raw) return EMPTY;
    const p = JSON.parse(raw) as Partial<Saved>;
    return {
      answers: p.answers ?? {},
      submitted: Boolean(p.submitted),
      startedAt: p.startedAt ?? null,
      earned: p.earned,
      shuffle: p.shuffle ?? {},
      questionOrder: p.questionOrder ?? [],
      checked: p.checked ?? [],
    };
  } catch {
    return EMPTY;
  }
}

/**
 * Cached snapshots keyed by attempt id. useSyncExternalStore compares snapshots
 * by identity, so every read of an unchanged attempt must return the same
 * object. `stored` is the attempt as saved; `active` also stamps a start time
 * the first time an exam is opened, so the countdown begins exactly once.
 */
const stored = new Map<string, Saved>();
const active = new Map<string, Saved>();

/** Read-only view of a saved attempt; never starts the clock. */
export function storedSnapshot(id: string): Saved {
  let v = stored.get(id);
  if (!v) {
    v = read(id);
    stored.set(id, v);
  }
  return v;
}

/** The attempt to run: a restored one, or a fresh one with the clock started and a new shuffle. */
export function activeSnapshot(exam: Exam, id: string): Saved {
  let v = active.get(id);
  if (!v) {
    const s = read(id);
    v = s.startedAt
      ? s
      : { ...s, startedAt: Date.now(), shuffle: generateShuffleMap(exam), questionOrder: generateQuestionOrder(exam) };
    active.set(id, v);
  }
  return v;
}

export function save(id: string, state: Saved) {
  stored.set(id, state);
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key(id), JSON.stringify(state));
  } catch {
    // Storage can be unavailable (private mode, blocked site data). The
    // attempt still works, it just isn't remembered.
  }
}

export function clear(id: string) {
  stored.delete(id);
  active.delete(id);
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key(id));
  } catch {
    // ignore
  }
}

/** localStorage is only read on mount, so there is nothing to subscribe to. */
export const subscribe = () => () => {};

/** The server has no stored attempt; the first client render matches it. */
export const serverSnapshot = (): Saved | null => null;
