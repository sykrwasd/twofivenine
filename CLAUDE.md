# CLAUDE.md: TWOFIVENINE

@AGENTS.md

## What this is

A Next.js 16 + React 19 + Tailwind 4 study app for the user's CS259 subjects. It reuses the mock-exam template from `../arab` (papers, Practice and Real modes, timer, question grid, review, history), but without audio or translations. There is no database: attempts and history live in `localStorage`. Run it with `npm run dev`.

## Rules for content

- **Theory and concept questions only.** No calculation questions and no "which formula is this" items, for every subject. Formulas may appear in the notes.
- Every note, question and term comes from the subject's lecture slides. Give each question an explanation and, where known, the slide number.
- If anything disagrees with the slides or the lecturer, they win.

## File layout

| Path | What it holds |
|---|---|
| `src/data/subjects.ts` | The subjects in the batch's status spreadsheet, grouped by `part` (1–6), including electives and LCC. No CTU, EET699, CSP600/650 or CST688. No part is singled out: the site is for every student. Set `ready: true` once a subject has content |
| `src/courses/types.ts` | `Course`, `Chapter` (note blocks), `Mcq`, `Tf`, `Term`, `Paper` |
| `src/courses/<slug>/` | One folder per subject: `chapters.ts` (notes), `questions.ts` (`MCQ`, `TF`), `terms.ts`, `index.ts` (course + papers) |
| `src/courses/index.ts` | `COURSES` registry keyed by slug |
| `src/lib/exams.ts` | Builds each paper from the pools with a seeded PRNG: 30 MCQ + 20 T/F, 2 pts each, out of 100, pass 50, 60 minutes |
| `src/lib/storage.ts`, `history.ts` | Saved attempts and the answer log behind the progress stats, keyed per subject |
| `src/components/ExamRunner.tsx`, `QuestionView.tsx` | Exam UI ported from arab |
| `src/app/contribute`, `CONTRIBUTING.md`, `src/data/prompt.ts` | Contribution guide. Students contribute by pasting `buildPrompt()` plus their slides into an AI and sending the output as a GitHub issue. Empty subjects show `ContributeCard` with the prompt filled in |
| `src/data/resources.ts` | Links to the shared Google Drive: each subject's folder (`SUBJECT_DRIVE`) and its subfolders by kind: `notes`, `pyq`, `tutorial`, `project`. Files stay in Drive, not in git. `needsMaterials()` (fewer than 2 filled folders) drives the "Needs materials" badges and the help-wanted list on /contribute; `hasNoDriveFolder()` marks subjects with no folder at all. Only list folders a logged-out visitor can open that also have files (the spreadsheet's "ADA" means the folder has files) |
| `.github/ISSUE_TEMPLATE/`, `src/data/site.ts` | Issue forms (wrong question, bug, subject material, resource) and the prefilled links to them |
| `src/app/[subject]/…` | Overview, `notes/[chapter]`, `terms`, `history`, `exam/[id]` and `exam/[id]/practice` (no history page; the answer log only feeds the progress stats) |

## Deployment

Static export (`output: "export"` in `next.config.ts`) served by Cloudflare Workers as static assets. `wrangler.jsonc` points `assets.directory` at `out/`; without it, `wrangler deploy` auto-detects Next.js and tries the OpenNext adapter, which fails. Cloudflare build settings: build command `npm run build`, deploy command `npx wrangler deploy`, `NODE_VERSION=22`. Check locally with `npx wrangler deploy --dry-run` or `npx wrangler dev` after a build. Because it's a static export, every dynamic route needs `generateStaticParams`, and `cacheComponents` / `partialPrefetching` stay off (PPR can't run in export mode). No server features: no route handlers, cookies, rewrites or server actions. Segment prefetch requests (`__next.<segment>.__PAGE__.txt`) 404 on the static host; Next falls back to the full `.txt` payload, so navigation still works.

## Adding a subject

1. Extract the slide text (`.pptx` is a zip; read `ppt/slides/slideN.xml`). Look at slide images for formulas or tables that aren't text.
2. Create `src/courses/<slug>/` like `isp560`, register it in `src/courses/index.ts`, and set `ready: true` in `subjects.ts`. The build fails if those two don't match. The sidebar has no per-subject sub-links, so nothing else needs updating.
3. Each paper's chapters need at least 30 MCQ and 20 T/F in the pool. Keep T/F roughly half true.

## Testing

Run `npx tsc --noEmit`, `npx eslint` and `npx next build`. Then check the data: copy `src/lib` and `src/courses` to the scratchpad, rewrite `@/` imports to relative paths, compile with `tsc --module commonjs`, and assert that every paper has 50 questions (30/20), every MCQ has 4 distinct options, and there are no duplicate questions. Smoke-test in the browser: practice reveals the answer at once, a real paper answers all 50 and submits, the result survives a reload, terms search works, and there's no horizontal scroll at 375px.
