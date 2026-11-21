export type Subject = {
  /** Course code as printed on the slides, e.g. "ISP560". */
  code: string;
  /** Full course name. Fill in once the lecture slides arrive. */
  name?: string;
};

// LCC, TAC and CTU subjects are left out on purpose.
export const SUBJECTS: Subject[] = [
  { code: "ISP543", name: "Knowledge Based Systems" },
  { code: "ISP560", name: "Machine Learning" },
  { code: "ISP565", name: "Data Mining" },
  { code: "ISP568", name: "Fuzzy Logic Systems" },
  { code: "DSC651", name: "Data Representation and Reporting Techniques" },
];

export const slug = (code: string) => code.toLowerCase();

export const findSubject = (s: string) => SUBJECTS.find((x) => slug(x.code) === s.toLowerCase());
