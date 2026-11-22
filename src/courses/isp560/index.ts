import type { Course } from "../types";
import { CHAPTERS } from "./chapters";
import { MCQ, TF } from "./questions";
import { TERMS } from "./terms";

export const ISP560: Course = {
  slug: "isp560",
  code: "ISP560",
  name: "Machine Learning",
  lecturers: "Dr Azlin Ahmad, Dr Nor Nadiah Yusof",
  chapters: CHAPTERS,
  mcq: MCQ,
  tf: TF,
  terms: TERMS,
  papers: [
    { id: "A", title: "Paper A: Foundations & Perceptron", description: "Chapters 1–2: neurons, types of learning, linear separability, activation functions and the perceptron.", chapters: [1, 2] },
    { id: "B", title: "Paper B: KSOM & Associative Memory", description: "Chapters 3–4: competitive learning, SOM and KSOM, associative memory, Hopfield, BAM, RNNs.", chapters: [3, 4] },
    { id: "C", title: "Paper C: Data, Images & Applications", description: "Chapters 5–7: data preprocessing, image and signal processing, hybrid ANNs.", chapters: [5, 6, 7] },
    { id: "D", title: "Paper D: Mixed I", description: "All seven chapters, drawn at random. Closest to a full final.", chapters: [1, 2, 3, 4, 5, 6, 7] },
    { id: "E", title: "Paper E: Mixed II", description: "A second mixed paper with a different draw from all chapters.", chapters: [1, 2, 3, 4, 5, 6, 7] },
  ],
};
