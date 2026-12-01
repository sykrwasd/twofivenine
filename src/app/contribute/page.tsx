import type { Metadata } from "next";
import Link from "next/link";
import ConsentNote from "@/components/ConsentNote";
import PromptBox from "@/components/PromptBox";
import { buildPrompt } from "@/data/prompt";
import { DRIVE_ROOT, SUBJECT_DRIVE, hasNoDriveFolder, missingKinds, needsMaterials } from "@/data/resources";
import { REPO_URL, bugUrl, issueUrl, resourceUrl } from "@/data/site";
import { SUBJECTS, slug } from "@/data/subjects";

export const metadata: Metadata = {
  title: "Contribute · TWOFIVENINE",
  description: "Add a subject with an AI prompt, share notes and past papers, or report a problem.",
};

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <p className="text-xs font-semibold tracking-wide text-accent uppercase">{eyebrow}</p>
      <h2 className="mt-1 text-lg font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-4 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  );
}

const btn = "inline-flex rounded-lg border border-line bg-surface-2 px-3.5 py-2 text-sm font-semibold text-foreground transition hover:border-accent";

export default function ContributePage() {
  const waiting = SUBJECTS.filter((s) => !s.ready);
  const noFolder = SUBJECTS.filter((s) => hasNoDriveFolder(s.code));
  const needed = SUBJECTS.filter((s) => needsMaterials(s.code) && !hasNoDriveFolder(s.code));

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
        Contribute
      </p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Help the next batch</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">
        TWOFIVENINE is for every CS259 subject, from Part 1 to Part 6. Whatever Part you&apos;re in, you can add your subject, share resources, or tell us
        when something is wrong. No coding needed.
      </p>

      <div className="mt-8 space-y-5">
        <Section id="subject" eyebrow="1 · Add a subject" title="Turn your slides into notes and quizzes">
          <ConsentNote />
          <ol className="list-decimal space-y-1.5 pl-5 marker:text-accent">
            <li>Copy the prompt. For a prompt with your subject already filled in, open its page from the list below.</li>
            <li>In Claude or ChatGPT, attach all the lecture slides for the subject and paste the prompt.</li>
            <li>
              Open the{" "}
              <a href={issueUrl("subject-material.yml", "[Subject] ")} target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
                GitHub form
              </a>
              , fill in the subject name, and paste each of the 4 files the AI wrote into its own box. If a file is too long, attach it as a
              .txt file. It gets checked and added.
            </li>
          </ol>
          <PromptBox prompt={buildPrompt()} />
          <p className="text-xs">
            The prompt asks for theory and concept questions only, straight from the slides, each with an explanation and slide number.
          </p>
          <div>
            <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Subjects waiting ({waiting.length})</p>
            <div className="flex flex-wrap gap-2">
              {waiting.map((s) => (
                <Link
                  key={s.code}
                  href={`/${slug(s.code)}`}
                  title={s.name}
                  className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-foreground transition hover:border-accent"
                >
                  {s.code}
                </Link>
              ))}
            </div>
          </div>
        </Section>

        <Section id="resources" eyebrow="2 · Resources" title="Share notes, past years, tutorials and projects">
          <p>
            Every subject&apos;s resources live in the shared{" "}
            <a href={DRIVE_ROOT} target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
              Google Drive
            </a>
            , in four folders: <span className="font-medium text-foreground">Lecture Notes</span>,{" "}
            <span className="font-medium text-foreground">Past Year Questions</span>, <span className="font-medium text-foreground">Tutorials</span> and{" "}
            <span className="font-medium text-foreground">Senior&apos;s Project</span>. Got something that&apos;s missing? Share a link or the file and say
            where it&apos;s from.
          </p>
          <a href={issueUrl("resource.yml", "[Resource] ")} target="_blank" rel="noreferrer" className={btn}>
            Share a resource
          </a>
        </Section>

        <Section id="missing" eyebrow="Help wanted" title="Missing materials">
          <p>
            These subjects have little or nothing in the shared Drive yet. If you took one of them, your old notes, past year questions, tutorials or
            project would help a lot.
          </p>
          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
            {needed.map((s) => (
              <li key={s.code} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 bg-surface-2 px-4 py-3">
                <div className="min-w-0">
                  <Link href={`/${slug(s.code)}`} className="font-semibold text-foreground hover:text-accent">
                    {s.code}
                  </Link>
                  <span className="ml-2 text-xs">Part {s.part}</span>
                  <p className="text-xs">{s.name}</p>
                  <p className="mt-0.5 text-xs text-bad">Missing: {missingKinds(s.code).join(", ")}</p>
                </div>
                <div className="flex shrink-0 gap-3 text-xs font-medium">
                  {SUBJECT_DRIVE[s.code] && (
                    <a href={SUBJECT_DRIVE[s.code]} target="_blank" rel="noreferrer" className="hover:text-accent">
                      Drive ↗
                    </a>
                  )}
                  <a href={resourceUrl(s.code)} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    Share ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <div>
            <p className="mb-2 text-xs font-semibold tracking-wide uppercase">No Drive folder yet ({noFolder.length})</p>
            <p className="mb-2 text-xs">Nobody has started a folder for these. Share anything you have and one will be made.</p>
            <div className="flex flex-wrap gap-2">
              {noFolder.map((s) => (
                <Link
                  key={s.code}
                  href={`/${slug(s.code)}`}
                  title={`${s.name} (Part ${s.part})`}
                  className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-foreground transition hover:border-accent"
                >
                  {s.code}
                  <span className="ml-1.5 text-muted">P{s.part}</span>
                </Link>
              ))}
            </div>
          </div>
        </Section>

        <Section id="report" eyebrow="3 · Report a problem" title="Found a mistake?">
          <p>
            If a question, answer or explanation is wrong, use <span className="font-medium text-foreground">Report this question</span> under it after
            you answer. It opens a GitHub issue with the question filled in. For anything else that doesn&apos;t work, file a bug.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={issueUrl("wrong-question.yml", "[Question] ")} target="_blank" rel="noreferrer" className={btn}>
              Report a wrong question
            </a>
            <a href={bugUrl()} target="_blank" rel="noreferrer" className={btn}>
              Report a bug
            </a>
          </div>
        </Section>
      </div>

      <p className="mt-6 text-xs text-muted">
        Everything happens on{" "}
        <a href={REPO_URL} target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
          GitHub
        </a>
        ; you need a free account to open an issue.
      </p>
    </main>
  );
}
