/** Disclaimer shown wherever students are told to put lecture slides into an AI. */
export const CONSENT_TEXT =
  "Make sure your lecturer has consented to their slides being fed to an AI before you generate notes or questions. If you're not sure, ask them first.";

export default function ConsentNote({ className = "" }: { className?: string }) {
  return (
    <aside role="note" aria-label="Disclaimer" className={`rounded-xl border border-line bg-surface-2 px-4 py-3 ${className}`}>
      <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">Disclaimer</p>
      <p className="mt-1 text-sm leading-relaxed text-foreground">{CONSENT_TEXT}</p>
    </aside>
  );
}
