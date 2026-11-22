import type { Block } from "@/courses/types";
import DataTable from "./DataTable";
import Rich from "./Rich";

export default function NoteBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4 text-[15px] leading-relaxed text-muted">
      {blocks.map((b, i) => {
        switch (b.k) {
          case "h":
            return (
              <h2 key={i} className="pt-6 text-lg font-semibold tracking-tight text-foreground first:pt-0">
                {b.t}
              </h2>
            );
          case "p":
            return (
              <p key={i}>
                <Rich t={b.t} />
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-accent">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Rich t={it} />
                  </li>
                ))}
              </ul>
            );
          case "f":
            return (
              <div key={i} className="rounded-xl border border-line bg-surface-2 px-4 py-3">
                <p className="font-mono text-[15px] break-words text-foreground">{b.t}</p>
                {b.note && <p className="mt-1 text-xs">{b.note}</p>}
              </div>
            );
          case "table":
            return <DataTable key={i} rows={b.rows} />;
          case "ex":
            return (
              <div key={i} className="rounded-xl border border-line bg-surface p-4">
                <p className="mb-2 text-[11px] font-semibold tracking-wide text-accent uppercase">{b.title}</p>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm marker:text-muted">
                  {b.lines.map((l, j) => (
                    <li key={j}>
                      <Rich t={l} />
                    </li>
                  ))}
                </ol>
              </div>
            );
          case "tip":
            return (
              <p key={i} className="rounded-xl bg-accent-soft px-4 py-3 text-sm text-foreground">
                <Rich t={b.t} />
              </p>
            );
        }
      })}
    </div>
  );
}
