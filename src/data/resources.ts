/**
 * Each subject's Resources, from the shared Google Drive "[AIS] NOTES CDCS259":
 * SEMESTER n / <subject> / { LECTURE NOTES, PAST YEAR QUESTIONS, SENIOR'S PROJECT, TUTORIAL… }.
 * To add more, drop files into the right Drive folder; the links here stay the same.
 */
export type ResourceKind = "notes" | "pyq" | "tutorial" | "project";

export const RESOURCE_FOLDERS: { kind: ResourceKind; label: string; empty: string }[] = [
  { kind: "notes", label: "Lecture Notes", empty: "No lecture notes yet." },
  { kind: "pyq", label: "Past Year Questions", empty: "No past year questions yet." },
  { kind: "tutorial", label: "Tutorials & Tests", empty: "No tutorials yet." },
  { kind: "project", label: "Senior's Project", empty: "No seniors' projects yet." },
];

export type Resource = {
  /** Subject code, e.g. "ISP560". */
  subject: string;
  kind: ResourceKind;
  title: string;
  href: string;
  detail?: string;
};

const folder = (id: string) => `https://drive.google.com/drive/folders/${id}`;

/** The whole shared Drive. */
export const DRIVE_ROOT = folder("1rHP9q1ENwttjMqaLQQG24BZqLMMUDozm");

/** Each subject's own Drive folder. */
export const SUBJECT_DRIVE: Record<string, string> = {
  CSC401: folder("1FAyFJUxupTlySObIYPGnOLT0TBC_T9Yz"),
  CSC413: folder("1axYjZMMJv6nnLFFqg_pVkgyLFUiDqHc9"),
  CSC415: folder("1zGyJxry3k6R0vV4VnDdu_T5_TrKIcJBX"),
  MAT406: folder("1LBE3bW5wyKWLWGho6fj4UzcMy1pAMyOv"),
  MGT400: folder("1qI1kYvwmDMskHL02bbuVaLifrKlV8J_n"),
  ACC407: folder("1-yJ9pjYHPfY5LMYADHQdEljp72zCda3q"),
  CSC435: folder("1Ne2Cgmgtq4EdJTkTkyWDNv-5ZiLNsk_F"),
  ISP451: folder("1qLO61vWRlQYqWjcU0-9Ra74jTlGUjGIs"),
  ITT400: folder("1BHUkYS1CDwyArFMS-dlk0e-xT_U-nJR9"),
  MAT421: folder("16D9K-zBGYiceU55iyb-KJEoECzUIrITk"),
  ICT501: folder("1FqGyopEVUx9AoCs0-OjpqokdjgUW0d_g"),
  ISP500: folder("1BG708wiTfWf9grz3h0bfw6ev8tmwDfbZ"),
  ISP542: folder("1Vm5SP8nhhQScZG-PLzv5LHBYOShPko48"),
  MAT415: folder("1eEWhreSWmpJo_RegXKhHJnCNhXsfXmId"),
  ISP543: folder("1uGl51OpUpE7vdkInVU8BbcXRoDQ7_VcO"),
  ISP560: folder("1j7hQM4dm0es7nLjpNGs22NEG_wyjLOjc"),
  ISP565: folder("1isx0VSqc55Q7xxb45pPwTCdrg6vBVyVo"),
  ISP610: folder("1jrFQKF09NsNq-W95vOt00z38dA5mgPR6"),
  ISP611: folder("1FA9TyI4U_pZrdF5P2JuaFq3QwJ59Z9Hd"),
  ISP640: folder("1Y6KisWyPAbqu4bp1Awq62VmPLPrR0QfA"),
  STA416: folder("16lTQiNqQsxpGOnjNXmgshd3dytpdSC2U"),
  ENT600: folder("1YEsa-tuUAHifHGXjl7xBEAUjrNjgMI8v"),
  ICT652: folder("1SXfUkoGYb_b_o22pGzb_UQfCzKj7_FEZ"),
  ISP624: folder("1HJnwnRHAk8WPFgbcFeO-S_tFiv11FM5g"),
};

const R = (subject: string, kind: ResourceKind, title: string, id: string): Resource => ({ subject, kind, title, href: folder(id), detail: "Google Drive folder" });

export const RESOURCES: Resource[] = [
  // Part 1
  R("CSC401", "notes", "Lecture notes", "11IlXD8-5rUsCTp6ExqUt_vbyMGXRPyTu"),
  R("CSC401", "pyq", "Past year questions", "1uLDnKG7Nx8HgBovbj5UTKv2DUjvjkyEt"),
  R("CSC401", "tutorial", "Tutorials", "1RA05Gfkyl8R3zXFjrGCMJ8UeCTNsx_yp"),
  R("CSC401", "project", "Senior's project", "1tqpNfyfQYzTcrlCiCuXppBPbVJXLbRDT"),
  R("CSC413", "notes", "Lecture notes", "1m9_qYdWkSIy8yZjonA4Y3O5sZ-ODd6PZ"),
  R("CSC413", "pyq", "Past year questions", "1JyUZsIRWTEhho8mcrSFTvTn4h2Eg4Iip"),
  R("CSC413", "tutorial", "Tutorials", "1ke3b69aftxGvMvt3Te92-geg7lk5arKj"),
  R("CSC413", "project", "Senior's project", "1mRmJvQ1Z5FOaoPkD9FWOMnyLd6TPQefG"),

  // Part 2
  R("ACC407", "pyq", "Past year questions", "1Kf__Ux8xprkqq4C-5mTGYkyyytBCl2s2"),
  R("ACC407", "tutorial", "Tutorials", "18RlNWHFZEY9L1QGkxkaz7n9xtGfqkdDW"),
  R("ACC407", "project", "Project 1", "1PurMifcbaIbnyWxkeKC5PpQ8CSV7kIvr"),
  R("ACC407", "project", "Project 2", "1ySwI9qME9l0p4TjVb7u0f9ho1I1pd78K"),
  R("CSC435", "notes", "Lecture notes", "1IGBVQ-1E3BbN320SZPsUJpVvwgcZU33R"),
  R("CSC435", "pyq", "Past year questions", "1qDXs7Nkr4ZDOvjVrLFMJY5ibl4Jjp6Gt"),
  R("CSC435", "tutorial", "Tests", "1YhSHjpFW6uOSJQ0mQ6ZNTSWiVbuxL1rO"),
  R("CSC435", "project", "Senior's project", "1r1Kixdw0HYxS8e2Rvk0oFH3E5f297g36"),
  R("ISP451", "notes", "Lecture notes", "1uftT1ij-K7ugMglA_fB266N-blTCGgoO"),
  R("ISP451", "pyq", "Past year questions", "1BjkG_67yOqixX7qj9a76vgRIN6k0S9rc"),
  R("ISP451", "tutorial", "Exercises", "1kxGTCEYBKQXd9QtnwS_QrRlCUxudGLiR"),
  R("ISP451", "project", "Senior's project", "1-k130nxQrHiNS77tcGHzMMAk4SvbpK4s"),
  R("ITT400", "notes", "Notes", "1gDwqPwk5teW6r5AUYLHk5y4cHVcylhJs"),
  R("ITT400", "pyq", "Past year questions", "1qbdHHOddRquKtW0Ikbic020FAaqxJL0n"),
  R("ITT400", "tutorial", "Tutorials", "1XlFirZX6KCemE64KobukAmoc1Py1whUl"),
  R("ITT400", "project", "Senior's project", "1_7RW1heOE9VJmzpzWHe_WxvqiPNz1jRk"),
  R("MAT421", "tutorial", "Exercises", "1Z3Ggu3aPlCTIjWJeE-9qV1GBimJIqh0p"),

  // Part 3
  R("ICT501", "notes", "Lecture notes", "1wVtyGeiIPAUYmbEQhV-taSEIrMqhNFiH"),
  R("ISP500", "notes", "Lecture notes", "113v51SAS8AfyGDsY1cixKG7PJZp3qIl7"),
  R("ISP500", "pyq", "Past year questions", "118Fy1-0j0Fy7hOmdw6yucZ2oDfIKqBxD"),
  R("ISP500", "project", "Senior's project", "1A0kptpkUzvUh7KM1YpPFwqLiVzZF1tb-"),
  R("MAT415", "notes", "Lecture notes", "1rMMcCVfyU1w7iXaoPCKfOmSaFKB43ytn"),

  // Part 4
  R("ISP560", "notes", "Lecture notes", "1FNO8hwJfGpV_nuPelACf9P5rvrtWbhVn"),
  R("ISP560", "pyq", "Past year questions", "1_rF_Yg4VjIgo53eE__Obq111ot3wHzwG"),
  R("ISP560", "project", "Senior's project", "1ekWXmp5IXPh34QcEOnW4OCsv03BOvoZg"),

  // Part 5
  R("STA416", "notes", "Lecture notes", "10orRo7yGv8exLJQvMzxgCgRgR8yF-HJI"),
  R("STA416", "pyq", "Past year questions", "1qgE-ir_LfGqmx2qbA92XS78A8xJZo_Fp"),
  R("STA416", "tutorial", "Tutorials", "1UsYITk8mfcIUyN-mfZRVseWd6DBR5vVT"),
  R("STA416", "project", "Senior's project", "1G-ItR_tVTL4GOEAHNBr0X72yRpS6vdtB"),

  // Part 6
  R("ENT600", "notes", "Lecture notes", "1I5s1YHzwHKhkk9ctdr8zoMZssDyTDX6w"),
  R("ENT600", "project", "Senior's project", "1l2_Y95XSijBPmfejZhr3pjwCpF1dsfh9"),
  R("ISP624", "project", "Senior's project", "1cKU_7o9MR0B52UZ2tcrP-YHtfALBE9rl"),
];

export const resourcesFor = (code: string) => RESOURCES.filter((r) => r.subject.toUpperCase() === code.toUpperCase());

/** A subject "needs materials" when the shared Drive has fewer than two of its folders filled. */
export const needsMaterials = (code: string) => resourcesFor(code).length < 2;

/** Folder labels this subject has nothing in yet. */
export const missingKinds = (code: string) => {
  const have = new Set(resourcesFor(code).map((r) => r.kind));
  return RESOURCE_FOLDERS.filter((f) => !have.has(f.kind)).map((f) => f.label);
};

/**
 * Subjects people take that have no folder in the shared Drive at all (some are electives, so they aren't
 * subject pages on the site). Listed on the Contribute page so someone can start one.
 */
export const NO_DRIVE_FOLDER: { part: number; code: string; name?: string }[] = [
  { part: 3, code: "DSC551", name: "Programming for Data Science" },
  { part: 4, code: "DSC651", name: "Data Representation and Reporting Techniques" },
  { part: 4, code: "ICT551", name: "Human Computer Interaction" },
  { part: 4, code: "ISP568", name: "Fuzzy Logic Systems" },
  { part: 5, code: "ISP688", name: "Intelligent Decision Making Support Systems" },
  { part: 5, code: "ITT569" },
  { part: 6, code: "STA572", name: "Time Series Analysis and Forecasting" },
];
