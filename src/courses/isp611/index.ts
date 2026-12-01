import type { Course } from "../types";
import { CHAPTERS } from "./chapters";
import { MCQ, TF } from "./questions";
import { TERMS } from "./terms";

export const ISP611: Course = {
  slug: "isp611",
  code: "ISP611",
  name: "Optimization Algorithms and Application",

  chapters: CHAPTERS,
  mcq: MCQ,
  tf: TF,
  terms: TERMS,

  papers: [
    {
      id: "A",
      title: "Paper A: Optimization Fundamentals",
      description:
        "Chapter 1: Optimization concepts, objective functions, constraints, benchmark problems and optimization steps.",
      chapters: [1],
    },
    {
      id: "B",
      title: "Paper B: Genetic Algorithm",
      description:
        "Chapter 2: Genetic Algorithm, biological concepts, representation, evolutionary operators, penalties and parameter setting.",
      chapters: [2],
    },
    {
      id: "C",
      title: "Paper C: Nature-Inspired Algorithms",
      description:
        "Chapters 3–4: Cuckoo Search and Firefly Algorithm, biological inspiration, search mechanisms and algorithm behaviour.",
      chapters: [3, 4],
    },
    {
      id: "D",
      title: "Paper D: Mixed I",
      description:
        "All chapters, drawn at random.",
      chapters: [1, 2, 3, 4],
    },
    {
      id: "E",
      title: "Paper E: Mixed II",
      description:
        "A second mixed draw covering all available chapters.",
      chapters: [1, 2, 3, 4],
    },
  ],
};