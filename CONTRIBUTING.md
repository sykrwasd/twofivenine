# Contributing to TWOFIVENINE

TWOFIVENINE is a study room for every core subject in CS259, from Part 1 to Part 6. Each subject already has a page, and anyone from any Part can add to it. You can help without writing any code. The same guide is on the site at `/contribute`.

## 1. Add a subject

> **Disclaimer:** Make sure your lecturer has consented to their slides being fed to an AI before you generate notes or questions. If you're not sure, ask them.

1. Open the subject's page on the site. Its **Help build** card has an AI prompt with the subject already filled in. Copy it.
2. In Claude or ChatGPT, attach all the lecture slides for the subject and paste the prompt.
3. Open an **Add a subject's notes and quiz** issue. Fill in the subject name, then paste each of the 4 files the AI wrote (`chapters.ts`, `questions.ts`, `terms.ts`, `index.ts`) into its own box. GitHub allows about 65,000 characters per issue, so if a file doesn't fit, save it as `.txt` and drag it into its box. Attaching the slides helps the content get checked.

The prompt asks for notes, key terms, and at least 60 multiple-choice and 40 true/false questions. The questions are:

- theory and concepts only: no calculations and no "which formula is this";
- taken from the slides only;
- each given an explanation that cites the topic and slide;
- multiple choice with exactly one right answer and three plausible wrong ones;
- true/false roughly half true.

Its output is four files for `src/courses/<slug>/`: `chapters.ts`, `questions.ts`, `terms.ts` and `index.ts`. A maintainer checks them, registers the subject in `src/courses/index.ts`, sets `ready: true` in `src/data/subjects.ts`, and runs `npx tsc --noEmit`, `npx eslint` and `npx next build`.

Comfortable with git? You can open a pull request with those steps yourself.

## 2. Share resources

Every subject's resources live in the shared Google Drive (`[AIS] NOTES CDCS259`), in four folders: **Lecture Notes**, **Past Year Questions**, **Tutorials** and **Senior's Project**. Open a **Resource for a subject** issue with a link or the file, and say where it's from. It gets added to the Drive; the links in `src/data/resources.ts` point at the Drive folders, so they don't change.

## 3. Report a problem

- **Wrong or unclear question**: after answering, click *Report this question*. It opens an issue with the question filled in. Say what the right answer should be and which slide shows it.
- **Bug**: open a **Bug report** issue with the page, what happened, and your device and browser.
