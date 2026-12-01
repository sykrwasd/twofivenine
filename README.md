<p align="center"><img src="src/app/icon.svg" width="96" height="96" alt="TWOFIVENINE logo"></p>

<h1 align="center">TWOFIVENINE</h1>

A study room for **CS259 – Bachelor of Information Systems (Hons.) Intelligent Systems Engineering** at UiTM. Every core subject from Part 1 to Part 6 has its own page with notes, key terms, mock papers and links to shared resources.

## What's inside

- **Chapter notes** condensed from the lecture slides, with tables, worked examples and exam tips.
- **Key terms**, searchable and filterable by chapter.
- **Mock papers**: five per subject, each with 30 multiple-choice and 20 true/false questions. Every question is theory and concepts only and comes with an explanation and slide reference.
  - **Practice mode** is untimed and shows each answer as soon as you pick it.
  - **Real mode** has a 60-minute timer and shows the answers on submit.
- **Progress tracking**, saved in your browser. There are no accounts and no database.
- **Resources**: each subject links to its folders in the shared Google Drive: Lecture Notes, Past Year Questions, Tutorials & Tests, and Senior's Project.
- **Report a problem**: a link under every answered question opens a GitHub issue with the question filled in.
- Dark mode by default, with a light mode toggle.

## Subjects

| Part | Subjects |
|---|---|
| 1 | CSC401, CSC413, CSC415, MAT406, MGT400 |
| 2 | ACC407, CSC435, ISP451, ITT400, MAT421 |
| 3 | DSC551, ICT501, ISP500, ISP542, LCC401, MAT415 |
| 4 | ISP543, **ISP560 Machine Learning**, **ISP565 Data Mining**, DSC651, ICT551, ISP568, LCC500 |
| 5 | ISP610, ISP611, ISP640, STA416, ISP688, ITT569 |
| 6 | ENT600, ICT652, ISP624, STA572, ISP550|

Subjects in **bold** have notes and mock papers. The others have a resources page and are waiting for someone to add their questions.

## Contributing

You don't need to code. Each subject without questions has a **Help build** card with a ready-made AI prompt:

1. Copy the prompt from the subject's page. Its code and name are already filled in.
2. Paste it into Claude or ChatGPT with the subject's lecture slides attached.
3. Send the answer through a GitHub issue.

> **Disclaimer:** Make sure your lecturer has consented to their slides being fed to an AI before you generate notes or questions.

You can also share notes, past year questions or tutorials, or report a wrong question. See [CONTRIBUTING.md](CONTRIBUTING.md) or the site's **Contribute** page.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Before opening a pull request, run:

```bash
npx tsc --noEmit
npx eslint
npx next build
```

## How it's built

Next.js 16, React 19 and Tailwind CSS 4, all static.

| Path | What it holds |
|---|---|
| `src/data/subjects.ts` | The subject list, grouped by part |
| `src/data/resources.ts` | Google Drive folder links for each subject |
| `src/courses/<subject>/` | A subject's notes, questions, key terms and papers |
| `src/lib/exams.ts` | Builds the mock papers and grades them |
| `src/app/` | Pages: home, subject, notes, key terms, exams, contribute |

## Disclaimer

This is unofficial study material made by students. If anything here disagrees with your lecture slides or your lecturer, they win.
