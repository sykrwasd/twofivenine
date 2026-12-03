/**
 * Each subject's Resources, from the shared Google Drive "[AIS] NOTES CDCS259":
 * SEMESTER n / <subject> / { LECTURE NOTES, PAST YEAR QUESTIONS, SENIOR'S PROJECT, TUTORIAL… }.
 * Only folders a logged-out visitor can open AND that have files are listed (checked against the batch's status
 * spreadsheet, where "ADA" means the folder has files). To add more, drop files into the right Drive folder.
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

/** Each subject's own Drive folder (only subjects that have one in the shared Drive). */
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
  DSC551: folder("1Nyj5SqcsOyQIfyGCPpLcO0k78kyKERGj"),
  ICT501: folder("1FqGyopEVUx9AoCs0-OjpqokdjgUW0d_g"),
  ISP500: folder("1BG708wiTfWf9grz3h0bfw6ev8tmwDfbZ"),
  ISP542: folder("1Vm5SP8nhhQScZG-PLzv5LHBYOShPko48"),
  LCC401: folder("1PuKY7rs2MSzia021zmL721TwPdl9yaY9"),
  MAT415: folder("1eEWhreSWmpJo_RegXKhHJnCNhXsfXmId"),
  ISP543: folder("1uGl51OpUpE7vdkInVU8BbcXRoDQ7_VcO"),
  ISP560: folder("1j7hQM4dm0es7nLjpNGs22NEG_wyjLOjc"),
  ISP565: folder("1isx0VSqc55Q7xxb45pPwTCdrg6vBVyVo"),
  LCC500: folder("1Q-a8IxuPFJQbfotb4o2MJBVcciCGWElM"),
  ISP610: folder("1jrFQKF09NsNq-W95vOt00z38dA5mgPR6"),
  ISP611: folder("1FA9TyI4U_pZrdF5P2JuaFq3QwJ59Z9Hd"),
  ISP640: folder("1Y6KisWyPAbqu4bp1Awq62VmPLPrR0QfA"),
  STA416: folder("16lTQiNqQsxpGOnjNXmgshd3dytpdSC2U"),
  ENT600: folder("1YEsa-tuUAHifHGXjl7xBEAUjrNjgMI8v"),
  ICT652: folder("1SXfUkoGYb_b_o22pGzb_UQfCzKj7_FEZ"),
  ISP624: folder("1HJnwnRHAk8WPFgbcFeO-S_tFiv11FM5g"),
  ISP550: folder("1Cy6dRWz_4AYZZKMzCBcLBi5HOyWVzt2U"),
};

const R = (subject: string, kind: ResourceKind, title: string, id: string): Resource => ({ subject, kind, title, href: folder(id), detail: "Google Drive folder" });

export const RESOURCES: Resource[] = [
  // Part 1
  R("CSC401", "notes", "Lecture notes", "11IlXD8-5rUsCTp6ExqUt_vbyMGXRPyTu"),
  R("CSC401", "pyq", "Past year questions", "1uLDnKG7Nx8HgBovbj5UTKv2DUjvjkyEt"),
  R("CSC413", "notes", "Lecture notes", "1m9_qYdWkSIy8yZjonA4Y3O5sZ-ODd6PZ"),
  R("CSC413", "pyq", "Past year questions", "1JyUZsIRWTEhho8mcrSFTvTn4h2Eg4Iip"),
  R("CSC413", "project", "Senior's project", "1mRmJvQ1Z5FOaoPkD9FWOMnyLd6TPQefG"),
  R("CSC415", "notes", "Lecture notes", "1-Yh3TKWxcouEvnG4Cw01xSYyEF7ntSb4"),
  R("CSC415", "pyq", "Past year questions", "1aHLFFAXD7FgkTXrg22vCVubjtrHHFEsN"),
  R("CSC415", "project", "Senior's project", "1a_7fTRCh7EndXPyKRwVvwzGI34BkINYT"),
  R("MAT406", "pyq", "Past year questions", "1620P10SZff9x5xVGPdEJRay9HSI8NNnE"),
  R("MAT406", "project", "Senior's project", "12Fvb3Ptk9cCGx5Lbxjwn-YtQgpgR9quP"),
  R("MGT400", "project", "Senior's project", "1ij_MikNOaZ6wpMHq1vRj9_QONSVtZdHE"),

  // Part 2
  R("ACC407", "tutorial", "Tutorials", "18RlNWHFZEY9L1QGkxkaz7n9xtGfqkdDW"),
  R("ACC407", "project", "Senior's project", "1Apbl8zlvoZLZ6HvaimTzmsEX1i6mytbJ"),
  R("CSC435", "notes", "Lecture notes", "1IGBVQ-1E3BbN320SZPsUJpVvwgcZU33R"),
  R("CSC435", "pyq", "Past year questions", "1qDXs7Nkr4ZDOvjVrLFMJY5ibl4Jjp6Gt"),
  R("CSC435", "project", "Senior's project", "1r1Kixdw0HYxS8e2Rvk0oFH3E5f297g36"),
  R("ISP451", "notes", "Lecture notes", "1uftT1ij-K7ugMglA_fB266N-blTCGgoO"),
  R("ISP451", "pyq", "Past year questions", "1BjkG_67yOqixX7qj9a76vgRIN6k0S9rc"),
  R("ISP451", "tutorial", "Tutorials", "1kxGTCEYBKQXd9QtnwS_QrRlCUxudGLiR"),
  R("ISP451", "project", "Senior's project", "1-k130nxQrHiNS77tcGHzMMAk4SvbpK4s"),
  R("ITT400", "notes", "Lecture notes", "1gDwqPwk5teW6r5AUYLHk5y4cHVcylhJs"),
  R("ITT400", "pyq", "Past year questions", "1qbdHHOddRquKtW0Ikbic020FAaqxJL0n"),
  R("ITT400", "tutorial", "Tutorials", "1XlFirZX6KCemE64KobukAmoc1Py1whUl"),
  R("ITT400", "project", "Senior's project", "1_7RW1heOE9VJmzpzWHe_WxvqiPNz1jRk"),
  R("MAT421", "notes", "Lecture notes", "14eMHVQQERRtF8lxvxbprt8s57OE3BIGc"),
  R("MAT421", "pyq", "Past year questions", "1pCmqcooEapOS6eQ7LFrcfJifdcOwoS-R"),
  R("MAT421", "tutorial", "Tutorials", "1Z3Ggu3aPlCTIjWJeE-9qV1GBimJIqh0p"),

  // Part 3
  R("DSC551", "notes", "Lecture notes", "1LgcH3jXcGFR_2IhlAld46EeHke-waJOb"),
  R("DSC551", "pyq", "Past year questions", "1L7qtmopHxER0A0j2EiY8iFN3mZ2i1vY2"),
  R("DSC551", "tutorial", "Tutorials", "1kaOYBuVOJN3vdwOhYlUthGBr1qlded0X"),
  R("ICT501", "notes", "Lecture notes", "1wVtyGeiIPAUYmbEQhV-taSEIrMqhNFiH"),
  R("ICT501", "pyq", "Past year questions", "1Fafj275VseJWEdhpnoPrwNACBQROJcEa"),
  R("ICT501", "project", "Senior's project", "1IgniUWZ4ZzV3BZlXS9LT0_RdZBseph5S"),
  R("ISP500", "notes", "Lecture notes", "113v51SAS8AfyGDsY1cixKG7PJZp3qIl7"),
  R("ISP500", "pyq", "Past year questions", "118Fy1-0j0Fy7hOmdw6yucZ2oDfIKqBxD"),
  R("ISP500", "project", "Senior's project", "1A0kptpkUzvUh7KM1YpPFwqLiVzZF1tb-"),
  R("ISP542", "notes", "Lecture notes", "1M_OmYw8efhGyVW3BXx-FPnthqmLy5Vo7"),
  R("ISP542", "pyq", "Past year questions", "1KVrQxrJGmUfT060HiDATgT162DWPbPzZ"),
  R("ISP542", "project", "Senior's project", "17yjuMBmNWSFlSZMqCAZBR22oiH5Hwxpw"),
  R("LCC401", "pyq", "Past year questions", "1btO5TVE4hPJXghzvkTFJ4QX_loyem74M"),
  R("LCC401", "project", "Senior's project", "1Q-GuzMLLNTC2rrrZpUE-GTT62ODuQ3sl"),
  R("MAT415", "notes", "Lecture notes", "1rMMcCVfyU1w7iXaoPCKfOmSaFKB43ytn"),
  R("MAT415", "pyq", "Past year questions", "15DrPCzBTn5As9YQnzQz4rhIM4fV92t-8"),
  R("MAT415", "project", "Senior's project", "10FSIUbcH4uv895tZZdFo1yujUu4VWWV3"),
  R("MAT415", "tutorial", "Tutorials", "1oq6g2Bqc2NCMW-QYKRhxIZIqqnX6EaD0"),
  
  // Part 4
  R("ISP560", "notes", "Lecture notes", "1FNO8hwJfGpV_nuPelACf9P5rvrtWbhVn"),
  R("ISP560", "pyq", "Past year questions", "1_rF_Yg4VjIgo53eE__Obq111ot3wHzwG"),
  R("ISP560", "project", "Senior's project", "1ekWXmp5IXPh34QcEOnW4OCsv03BOvoZg"),
  R("LCC500", "tutorial", "Assessment 1", "1NzOl-t-G8jOv8nvJinQOPJIJAWRX9dfZ"),
  R("LCC500", "tutorial", "Assessment 2", "1znQYnZOGxhCqWaZV6tFYmScRdv87RWCL"),
  R("ISP543", "notes", "Lecture notes", "1Xcd0WnC3hDX6sH6w1F0PboXuvUHRPvgH"),
  R("ISP543", "pyq", "Past year questions", "1DX4qOtFvOurfRGRPJpH7zfCHw1o5SI8g"),
  R("ISP543", "project", "Senior's project", "1tx4okgQ9XfTDu8yXe38BPFc3iPhTEW7A"),
  R("ISP565", "notes", "Lecture notes", "10f-R9snqCIhg7WYZ3gvhFGclZIiq1iiT"),
  R("ISP565", "pyq", "Past year questions", "10oTKQTrsoEzaCmXJKr6U4YTcqL3ZE7dz"),
  R("ISP565", "project", "Senior's project", "1QAgsS6m3d76rwylNKLwnKW17cplnVSq1"),
  R("DSC651", "notes", "Lecture notes", "1JKiIws0L2DElxGJ7V7FB6CiuLm1CEzA8"),
  R("DSC651", "pyq", "Past year questions", "15rzFfzj80DGh7URah_BDq4eThL0xLqXq"),
  R("DSC651", "project", "Senior's project", "1nl1s2FiutgWdkjUddpcVS3idv3OwYSK-"),
  R("ICT551", "notes", "Lecture notes", "1c-8E4WfOHp5QKzsK93VO6AQwgrn1uVF3"),
  R("ICT551", "pyq", "Past year questions", "1NtJX7vEwHgdS8UhrprvwUD59DCeiXcwk"),
  R("ISP568", "notes", "Lecture notes", "1vjBXoaTuDleukN_Vofum5SqfSvm9XKLt"),
  R("ISP568", "pyq", "Past year questions", "1flhr3ttWI77y1FpAyJ3SCy8wavDdYM9W"),
  
  // Part 5
  R("ISP610", "notes", "Lecture notes", "1P5gkjF98IPh20HZjExi3BTQdlleFeyZT"),
  R("ISP610", "pyq", "Past year questions", "1sgrfmtwbxFmMIl-b1aIa3ep3bbTCgaC"),
  R("ISP610", "project", "Senior's project", "1RmLIr_QYknw2MxABfodeB4jj9A5HH4EN"),
  R("ISP611", "notes", "Lecture notes", "1v2z7z3bEu0GpXPt6QUZz5_AcWv73VyaX"),
  R("ISP611", "pyq", "Past year questions", "1J3L3-SY5QrqXrRW3Ahs5IED4TwKcWfTF"),
  R("ISP611", "project", "Senior's project", "1wwOVSfbog31d9HJAgN3nAifTQirpFB1-"),
  R("ISP640", "notes", "Lecture notes", "11A8c9AXrWQpUZT0XhCOx_kwvks8T7nftb"),
  R("ISP640", "pyq", "Past year questions", "1OM8hPd6-irnBWNeJO_d8xJmmf0XSMfAw"),
  R("ISP640", "project", "Senior's project", "18p6smjGU6TOK4D80tp_jrVRx5-Ka0kmU"),
  R("ISP688", "notes", "Lecture notes", "1SBbnyXBBl6oByEa8ir9mnlbRxhaumbT8"),
  R("ISP688", "pyq", "Past year questions", "1k_leflj8WfEiCN25k5I4C5EJdmx5q2EI"),
  R("ISP688", "project", "Senior's project", "1Cfe0_Cph8qYmjMqkjxsDD5Kj-epEjlNR"),
  R("ITT569",  "notes", "Lecture notes", "11goXEr0JRBfNSY0C5kggunxmLRtEhJ30V"),
  R("ITT569", "pyq", "Past year questions", "1SxnDlmYQkHefLDK1_Bkp-UTarixXi6ZZ"),
  R("STA416", "pyq", "Past year questions", "1qgE-ir_LfGqmx2qbA92XS78A8xJZo_Fp"),

  // Part 6
  R("ENT600", "notes", "Lecture notes", "1I5s1YHzwHKhkk9ctdr8zoMZssDyTDX6w"),
  R("ENT600", "project", "Senior's project", "1l2_Y95XSijBPmfejZhr3pjwCpF1dsfh9"),
  R("ICT652", "pyq", "Past year questions", "1cvqzME0AQJiWamyWbZt4R8ahN8HrMSO8"),
  R("ISP624", "project", "Senior's project", "1cKU_7o9MR0B52UZ2tcrP-YHtfALBE9rl"),
  R("ISP550", "pyq", "Past year questions", "1u5ZXivkQSQYrZbT0RDUwUApp9pp9a10O"),
  R("STA572", "notes", "Lecture notes", "1GAq4eo3VNZAYOaXQh0OaQlTF1roOHQiL"),
  R("STA572", "pyq", "Past year questions", "1SECW-vG0gDKnhEI36p53lDKzNtbsT6mz"),
  R("STA572", "project", "Senior's project", "1uqtFOO4l6x9k7zEnw50tG2__Z0CF9l2a"),
  
];

export const resourcesFor = (code: string) => RESOURCES.filter((r) => r.subject.toUpperCase() === code.toUpperCase());

/** A subject "needs materials" when fewer than two of its folders have files anyone can open. */
export const needsMaterials = (code: string) => resourcesFor(code).length < 2;

/** Folder labels this subject has nothing in yet. */
export const missingKinds = (code: string) => {
  const have = new Set(resourcesFor(code).map((r) => r.kind));
  return RESOURCE_FOLDERS.filter((f) => !have.has(f.kind)).map((f) => f.label);
};

/** Subjects on the site with no folder in the shared Drive at all. */
export const hasNoDriveFolder = (code: string) => !SUBJECT_DRIVE[code.toUpperCase()];
