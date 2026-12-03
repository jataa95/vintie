type Props = { className?: string; withTagline?: boolean };

/** Vintie wordmark: chevron V with the red accent block, after the brand's own mark. Inherits text colour. */
export function Logo({ className = "", withTagline = false }: Props) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label="Vintie">
      <span className="flex items-end" aria-hidden>
        <svg viewBox="0 0 64 52" className="-mr-[0.06em] h-[1.05em] w-auto shrink-0">
          <polygon points="0,4 16,4 34,40 30,52" fill="currentColor" />
          <polygon points="16,4 26,4 40,34 34,40" fill="currentColor" opacity="0.88" />
          <polygon points="40,4 56,4 30,52 34,40" fill="currentColor" />
          <rect x="46" y="0" width="12" height="9" fill="#e1262d" />
        </svg>
        <span className="font-sans text-[1em] font-black tracking-[0.02em]" style={{ fontVariationSettings: '"wdth" 118' }}>
          INTIE
        </span>
        <span className="ml-[0.08em] self-start text-[0.28em] font-bold">®</span>
      </span>
      {withTagline && (
        <span className="mt-[0.35em] pl-[0.9em] font-mono text-[0.2em] font-semibold tracking-[0.12em] text-red">ACCESSORIES | WEARS</span>
      )}
    </span>
  );
}
