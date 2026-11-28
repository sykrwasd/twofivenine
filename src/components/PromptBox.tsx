"use client";

import { useState } from "react";

/** The contribution prompt with a copy button. */
export default function PromptBox({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; show the text so it can be copied by hand.
      setFailed(true);
      setOpen(true);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface-2">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5">
        <p className="text-xs font-semibold text-muted">AI prompt · {prompt.length.toLocaleString()} characters</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="cursor-pointer rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-semibold transition hover:border-accent"
          >
            {open ? "Hide" : "Show"}
          </button>
          <button
            type="button"
            onClick={copy}
            className="cursor-pointer rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
          >
            {copied ? "Copied ✓" : "Copy prompt"}
          </button>
        </div>
      </div>
      {failed && <p className="border-b border-line px-4 py-2 text-xs text-bad">Couldn&apos;t copy automatically. Select the text below and copy it.</p>}
      {open && (
        <pre className="max-h-96 overflow-auto px-4 py-3 font-mono text-[12px] leading-relaxed whitespace-pre-wrap text-foreground">{prompt}</pre>
      )}
    </div>
  );
}
