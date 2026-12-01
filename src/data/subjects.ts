export type Subject = {
  /** Course code as printed on the slides, e.g. "ISP560". */
  code: string;
  name: string;
  /** Semester part in the CS259 study plan (1–7). */
  part: number;
  /** Has notes and papers in src/courses (keep in sync with COURSES). Kept here so the sidebar doesn't bundle the content. */
  ready?: boolean;
};

// The subjects tracked in the batch's status spreadsheet, by Part. Includes the electives and LCC subjects people take.
// Resource links live in src/data/resources.ts. Not listed: CTU, EET699, and CSP600 / CSP650 / CST688 (no materials).
export const SUBJECTS: Subject[] = [
  { part: 1, code: "CSC401", name: "Fundamentals of Computer Science" },
  { part: 1, code: "CSC413", name: "Introduction to Interactive Multimedia" },
  { part: 1, code: "CSC415", name: "Fundamentals of Computer Problem Solving" },
  { part: 1, code: "MAT406", name: "Foundation Mathematics" },
  { part: 1, code: "MGT400", name: "Introduction to Management" },

  { part: 2, code: "ACC407", name: "Fundamental Financial Accounting and Reporting" },
  { part: 2, code: "CSC435", name: "Object-Oriented Programming" },
  { part: 2, code: "ISP451", name: "Information Systems Development" },
  { part: 2, code: "ITT400", name: "Introduction to Data Communication and Networking" },
  { part: 2, code: "MAT421", name: "Calculus I" },

  { part: 3, code: "DSC551", name: "Programming for Data Science" },
  { part: 3, code: "ICT501", name: "Database Management Systems" },
  { part: 3, code: "ISP500", name: "Foundation of Information Systems" },
  { part: 3, code: "ISP542", name: "Fundamentals of Artificial Intelligence" },
  { part: 3, code: "LCC401", name: "English for Mediating Texts" },
  { part: 3, code: "MAT415", name: "Discrete Mathematics" },

  { part: 4, code: "ISP543", name: "Knowledge Based Systems" },
  { part: 4, code: "ISP560", name: "Machine Learning", ready: true },
  { part: 4, code: "ISP565", name: "Data Mining", ready: true },
  { part: 4, code: "DSC651", name: "Data Representation and Reporting Techniques" },
  { part: 4, code: "ICT551", name: "Human Computer Interaction" },
  { part: 4, code: "ISP568", name: "Fuzzy Logic Systems" },
  { part: 4, code: "LCC500", name: "English for Workplace Communication" },

  { part: 5, code: "ISP610", name: "Business Data Analytics" },
  { part: 5, code: "ISP611", name: "Optimization Algorithms and Application", ready: true },
  { part: 5, code: "ISP640", name: "Computing Project Management" },
  { part: 5, code: "STA416", name: "Applied Probability and Statistics" },
  { part: 5, code: "ISP688", name: "Intelligent Decision Making Support Systems" },
  { part: 5, code: "ITT569", name: "Internet of Things" },

  { part: 6, code: "ENT600", name: "Technology Entrepreneurship" },
  { part: 6, code: "ICT652", name: "Ethical, Social, and Professional Issues in ICT" },
  { part: 6, code: "ISP624", name: "Special Topics in Artificial Intelligence" },
  { part: 6, code: "STA572", name: "Time Series Analysis and Forecasting" },
  { part: 6, code: "ISP550", name: "Information Systems Engineering" },
];

/** Parts in order, each with its subjects. */
export const PARTS = [...new Set(SUBJECTS.map((s) => s.part))].sort((a, b) => a - b).map((part) => ({
  part,
  subjects: SUBJECTS.filter((s) => s.part === part),
}));

export const slug = (code: string) => code.toLowerCase();

export const findSubject = (s: string) => SUBJECTS.find((x) => slug(x.code) === s.toLowerCase());
