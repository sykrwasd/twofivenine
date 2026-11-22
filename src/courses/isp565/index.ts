import type { Course } from "../types";
import { CHAPTERS } from "./chapters";
import { MCQ_A, TF_A } from "./questions-a";
import { MCQ_B, TF_B } from "./questions-b";
import { TERMS } from "./terms";

const ALL = [1, 2, 3, 4, 5, 6, 7];

export const ISP565: Course = {
  slug: "isp565",
  code: "ISP565",
  name: "Data Mining",
  lecturers: "Shuzlina Abdul Rahman, Sofianita Mutalib, Siti Nur Kamaliah Kamarudin",
  chapters: CHAPTERS,
  mcq: [...MCQ_A, ...MCQ_B],
  tf: [...TF_A, ...TF_B],
  terms: TERMS,
  papers: [
    { id: "A", title: "Paper A: Foundations & Data", description: "Chapters 1–2: what data mining is, KDD, tasks and techniques, attribute types, statistics and visualisation.", chapters: [1, 2] },
    { id: "B", title: "Paper B: Preprocessing & Decision Trees", description: "Chapters 3–4: cleaning, integration, transformation, reduction, classification and decision trees.", chapters: [3, 4] },
    { id: "C", title: "Paper C: Evaluation, Clustering & Association", description: "Chapters 5–7: evaluation metrics and methods, similarity, k-means, hierarchical clustering, Apriori and FP-Growth.", chapters: [5, 6, 7] },
    { id: "D", title: "Paper D: Mixed I", description: "All seven chapters, drawn at random. Closest to a full final.", chapters: ALL },
    { id: "E", title: "Paper E: Mixed II", description: "A second mixed paper with a different draw from all chapters.", chapters: ALL },
  ],
};
