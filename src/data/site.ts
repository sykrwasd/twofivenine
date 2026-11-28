/** Where contributions and reports go. The repository must be public for these links to work for others. */
export const REPO_URL = "https://github.com/sykrwasd/twofivenine";

/** Shown as "Made by" in the sidebar and home page footer. */
export const AUTHOR = { name: "sykrwasd", url: "https://github.com/sykrwasd" };

/** A new-issue link that opens one of the forms in .github/ISSUE_TEMPLATE with fields filled in. */
export function issueUrl(template: string, title: string, fields: Record<string, string> = {}) {
  const q = new URLSearchParams({ template, title, ...fields });
  return `${REPO_URL}/issues/new?${q.toString()}`;
}

export const subjectMaterialUrl = (code: string, name: string) =>
  issueUrl("subject-material.yml", `[Subject] ${code}`, { subject: `${code} ${name}` });

export const resourceUrl = (code: string) => issueUrl("resource.yml", `[Resource] ${code}`, { subject: code });

export const bugUrl = (page = "") => issueUrl("bug-report.yml", "[Bug] ", page ? { page } : {});

export const questionReportUrl = (subject: string, paper: string, question: string) =>
  issueUrl("wrong-question.yml", `[Question] ${subject} ${paper}`, { subject, paper, question: question.slice(0, 500) });
