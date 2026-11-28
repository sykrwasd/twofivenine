/**
 * Each subject's Resources, in three folders: Senior's Project, Past Year Questions and Lecture Notes.
 * `href` is a full link (a Google Drive folder or file works), or a file in public/resources/<subject>/
 * written as "/resources/<subject>/<file>".
 * The repository is public: only list material you're allowed to share.
 */
export type ResourceKind = "project" | "pyq" | "notes";

export const RESOURCE_FOLDERS: { kind: ResourceKind; label: string; empty: string }[] = [
  { kind: "project", label: "Senior's Project", empty: "No seniors' projects yet." },
  { kind: "pyq", label: "Past Year Questions", empty: "No past year questions yet." },
  { kind: "notes", label: "Lecture Notes", empty: "No lecture notes yet." },
];

export type Resource = {
  /** Subject code, e.g. "ISP560". */
  subject: string;
  kind: ResourceKind;
  title: string;
  href: string;
  /** Where it's from or when, e.g. "Senior, Mar 2025" or "Final exam, Feb 2025". */
  detail?: string;
};

export const RESOURCES: Resource[] = [
  // { subject: "ISP560", kind: "pyq", title: "All past year questions", href: "https://drive.google.com/drive/folders/…", detail: "Google Drive" },
];

export const resourcesFor = (code: string) => RESOURCES.filter((r) => r.subject.toUpperCase() === code.toUpperCase());
