/** The "259" mark: digits drawn as strokes so they never depend on a font. Keep in sync with src/app/icon.svg. */
export default function Logo({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="15" fill="#0a6a5f" />
      <g fill="none" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H21V32H9V43H21" stroke="#fff" />
        <path d="M38 21H26V32H38V43H26" stroke="#fff" />
        <path d="M55 32H43V21H55V43H43" stroke="#7ee0d0" />
      </g>
    </svg>
  );
}
