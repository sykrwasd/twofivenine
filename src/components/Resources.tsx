import { RESOURCE_FOLDERS, resourcesFor } from "@/data/resources";
import { resourceUrl } from "@/data/site";

function FolderIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={filled ? "text-accent" : "text-muted"}>
      <path fill="currentColor" d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.3c.4 0 .8.16 1.06.44L11.4 7H19.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />
    </svg>
  );
}

/** A subject's three resource folders: Senior's Project, Past Year Questions and Lecture Notes. */
export default function Resources({ code }: { code: string }) {
  const all = resourcesFor(code);

  return (
    <section id="resources" className="scroll-mt-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">Resources</h2>
        <a href={resourceUrl(code)} target="_blank" rel="noreferrer" className="text-sm font-medium text-muted transition hover:text-accent">
          Share one ↗
        </a>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {RESOURCE_FOLDERS.map(({ kind, label, empty }) => {
          const items = all.filter((r) => r.kind === kind);
          return (
            <div key={kind} className="rounded-2xl border border-line bg-surface p-4">
              <p className="flex items-center gap-2.5 text-sm font-semibold">
                <FolderIcon filled={items.length > 0} />
                <span className="min-w-0 flex-1">{label}</span>
                <span className="text-xs font-normal text-muted tabular-nums">{items.length}</span>
              </p>
              {items.length === 0 ? (
                <p className="mt-3 text-xs text-muted">{empty}</p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {items.map((r) => (
                    <li key={r.href}>
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-xl border border-line bg-surface-2 px-3 py-2 transition hover:border-accent"
                      >
                        <span className="block text-sm font-medium break-words">{r.title}</span>
                        {r.detail && <span className="mt-0.5 block text-xs text-muted">{r.detail}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
