export type Subject = {
  /** Course code as printed on the slides, e.g. "ISP560". */
  code: string;
  /** Full course name. Fill in once the lecture slides arrive. */
  name?: string;
  /** Has notes and papers in src/courses (keep in sync with COURSES). Kept here so the sidebar doesn't bundle the content. */
  ready?: boolean;
};

// LCC, TAC and CTU subjects are left out on purpose.
export const SUBJECTS: Subject[] = [
  { code: "ISP543", name: "Knowledge Based Systems" },
  { code: "ISP560", name: "Machine Learning", ready: true },
  { code: "ISP565", name: "Data Mining", ready: true },
  { code: "ISP568", name: "Fuzzy Logic Systems" },
  { code: "DSC651", name: "Data Representation and Reporting Techniques" },
];

export const slug = (code: string) => code.toLowerCase();

export const findSubject = (s: string) => SUBJECTS.find((x) => slug(x.code) === s.toLowerCase());
