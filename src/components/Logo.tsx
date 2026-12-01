/** The "259" mark: rounded digits drawn as strokes so they never depend on a font. Keep in sync with src/app/icon.svg. */
export default function Logo({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="15" fill="#2563eb" />
      <g fill="none" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 26.5A5.75 5.75 0 0 1 21 26.5C21 30 18.5 32 16 34.5L9.5 42.5H21.5" stroke="#fff" />
        <path d="M37.5 21.5H28L27 31C28.6 30 30.3 29.6 32 29.6A6.5 6.5 0 1 1 26.6 40" stroke="#fff" />
        <path d="M55 27.5A6 6 0 1 1 43 27.5A6 6 0 1 1 55 27.5V35C55 39.5 52 42.5 47 42.5" stroke="#bfdbfe" />
      </g>
    </svg>
  );
}
