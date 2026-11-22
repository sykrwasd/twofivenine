"use client";

import { useMemo, useState } from "react";
import type { Term } from "@/courses/types";

/** Searchable glossary, filterable by chapter. */
export default function TermsList({ terms, chapters }: { terms: Term[]; chapters: { n: number; title: string }[] }) {
  const [query, setQuery] = useState("");
  const [ch, setCh] = useState(0);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => (ch === 0 || t.ch === ch) && (!q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q)));
  }, [terms, query, ch]);

  return (
    <>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search terms or meanings"
          className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:border-accent"
        />
        <select
          value={ch}
          onChange={(e) => setCh(Number(e.target.value))}
          className="rounded-xl border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-accent"
          aria-label="Chapter"
        >
          <option value={0}>All chapters</option>
          {chapters.map((c) => (
            <option key={c.n} value={c.n}>
              Ch {c.n}: {c.title}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-3 text-xs text-muted">
        {shown.length} of {terms.length} terms
      </p>
      <dl className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface">
        {shown.map((t) => (
          <div key={t.term} className="grid gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-4">
            <dt className="font-semibold">
              {t.term}
              <span className="ml-2 align-middle text-[10px] font-semibold tracking-wide text-muted uppercase">Ch {t.ch}</span>
            </dt>
            <dd className="text-sm leading-relaxed text-muted">{t.def}</dd>
          </div>
        ))}
        {shown.length === 0 && <p className="px-5 py-6 text-sm text-muted">No terms match.</p>}
      </dl>
    </>
  );
}
