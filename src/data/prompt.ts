import type { Subject } from "./subjects";

/**
 * The prompt a student pastes into an AI chat (Claude, ChatGPT…) together with their lecture slides.
 * The AI's answer is the four files for src/courses/<slug>/, ready to be added to the site.
 */
export function buildPrompt(subject?: Subject): string {
  const code = subject?.code ?? "<SUBJECT CODE>";
  const name = subject?.name ?? "<SUBJECT NAME>";
  const slug = subject ? subject.code.toLowerCase() : "<subject code in lowercase>";

  return `You are helping me add the subject ${code} (${name}) to TWOFIVENINE, a study website for UiTM CS259 students. I have attached my lecture slides for this subject.

Read every slide, then write four TypeScript files for the folder src/courses/${slug}/: chapters.ts, questions.ts, terms.ts and index.ts.

Give me the files to DOWNLOAD, ideally all four together in one .zip file. Only if you can't create files, output each file in its own code block with the file name above it.

RULES
- Use ONLY what is in the attached slides. Don't add outside facts.
- Questions must be THEORY and CONCEPT only: definitions, purposes, comparisons, examples, facts. NO calculation questions and NO "which formula is this" questions. Formulas may appear in the notes.
- Every question has an explanation ("why") that says why the answer is right and ends with its source, e.g. "(Topic 3 part 2, slide 10)".
- Multiple choice: exactly one correct answer "a" and exactly three wrong options "d", all different. Make wrong options plausible (common mistakes, nearby concepts). No "all of the above".
- True/false: keep roughly half true and half false.
- Write at least 60 multiple-choice and 40 true/false questions, spread across all chapters, plus at least 40 key terms.
- Group the slides into chapters numbered 1, 2, 3… in the order of the topics. "ch" on every item is its chapter number.
- Write in clear, simple English.

FILE 1: chapters.ts (notes for every chapter)
import type { Chapter } from "../types";
export const CHAPTERS: Chapter[] = [
  {
    n: 1,
    title: "Chapter title",
    files: ["Name of the slide deck(s) this chapter comes from"],
    summary: "One or two sentences about the chapter.",
    blocks: [
      { k: "h", t: "Section heading (topic, slides)" },
      { k: "p", t: "A paragraph. Use **bold** for key words." },
      { k: "ul", items: ["Bullet point", "Bullet point"] },
      { k: "f", t: "A formula", note: "optional explanation" },
      { k: "table", rows: [["Header 1", "Header 2"], ["Cell", "Cell"]] },
      { k: "ex", title: "Worked example from the slides", lines: ["Step 1", "Step 2"] },
      { k: "tip", t: "An exam tip" },
    ],
  },
];

FILE 2: questions.ts
import type { Mcq, Tf } from "../types";
export const MCQ: Mcq[] = [
  { ch: 1, q: "Question text?", a: "Correct answer", d: ["Wrong 1", "Wrong 2", "Wrong 3"], why: "Why it's right (Topic 1, slide 4)." },
];
export const TF: Tf[] = [
  { ch: 1, s: "A statement.", t: true, why: "Why it's true or false (Topic 1, slide 5)." },
];

FILE 3: terms.ts
import type { Term } from "../types";
export const TERMS: Term[] = [
  { ch: 1, term: "Term", def: "One-line meaning." },
];

FILE 4: index.ts
import type { Course } from "../types";
import { CHAPTERS } from "./chapters";
import { MCQ, TF } from "./questions";
import { TERMS } from "./terms";
export const ${code.replace(/[^A-Za-z0-9]/g, "") || "SUBJECT"}: Course = {
  slug: "${slug}",
  code: "${code}",
  name: "${name}",
  chapters: CHAPTERS,
  mcq: MCQ,
  tf: TF,
  terms: TERMS,
  papers: [
    // Three papers that each cover a few chapters, then two mixed papers over all chapters.
    // Each paper needs at least 30 MCQ and 20 true/false among its chapters.
    { id: "A", title: "Paper A: …", description: "Chapters 1–2: …", chapters: [1, 2] },
    { id: "B", title: "Paper B: …", description: "Chapters 3–4: …", chapters: [3, 4] },
    { id: "C", title: "Paper C: …", description: "Chapters 5–6: …", chapters: [5, 6] },
    { id: "D", title: "Paper D: Mixed I", description: "All chapters, drawn at random.", chapters: [1, 2, 3, 4, 5, 6] },
    { id: "E", title: "Paper E: Mixed II", description: "A second mixed draw.", chapters: [1, 2, 3, 4, 5, 6] },
  ],
};

Before you answer, check: every multiple-choice question has 3 distinct wrong options, no question is repeated, no question needs a calculation, and every explanation cites a slide.`;
}
