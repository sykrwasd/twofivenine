/** A piece of a chapter's notes. Text may use **bold**. */
export type Block =
  | { k: "h"; t: string }
  | { k: "p"; t: string }
  | { k: "ul"; items: string[] }
  /** A formula, shown in monospace. */
  | { k: "f"; t: string; note?: string }
  /** First row is the header. */
  | { k: "table"; rows: string[][] }
  /** A worked example: one line per step. */
  | { k: "ex"; title: string; lines: string[] }
  | { k: "tip"; t: string };

export type Chapter = {
  n: number;
  title: string;
  /** Slide deck file name(s) the notes come from. */
  files: string[];
  summary: string;
  blocks: Block[];
};

// Questions are theory and concepts only: no calculations (the formulas live in the notes).

/** Multiple choice: `a` is the right answer, `d` the three distractors. `s` is the slide number. */
export type Mcq = { ch: number; q: string; a: string; d: string[]; why: string; s?: number };

/** True/false statement. */
export type Tf = { ch: number; s: string; t: boolean; why: string; sl?: number };

export type Term = { term: string; def: string; ch: number };

export type Paper = { id: string; title: string; description: string; chapters: number[] };

export type Course = {
  slug: string;
  code: string;
  name: string;
  lecturers: string;
  chapters: Chapter[];
  mcq: Mcq[];
  tf: Tf[];
  terms: Term[];
  papers: Paper[];
};
