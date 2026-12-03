type Props = { className?: string; tone?: "ink" | "white"; withTagline?: boolean };

/** Vintie wordmark: chevron V with the red accent block, after the brand's own mark. */
export function Logo({ className = "", tone = "ink", withTagline = false }: Props) {
  const fill = tone === "ink" ? "#121212" : "#ffffff";
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label="Vintie">
      <span className="flex items-end" aria-hidden>
        <svg viewBox="0 0 64 52" className="h-[1.05em] w-auto -mr-[0.06em]">
          <polygon points="0,4 16,4 34,40 30,52" fill={fill} />
          <polygon points="16,4 26,4 40,34 34,40" fill={fill} opacity="0.92" />
          <polygon points="40,4 56,4 30,52 34,40" fill={fill} />
          <rect x="46" y="0" width="12" height="9" fill="#d8232a" />
        </svg>
        <span
          className="font-sans text-[1em] font-black tracking-[0.02em]"
          style={{ color: fill, fontVariationSettings: '"wdth" 118' }}
        >
          INTIE
        </span>
        <span className="ml-[0.08em] self-start text-[0.28em] font-bold" style={{ color: fill }}>
          ®
        </span>
      </span>
      {withTagline && (
        <span className="mt-[0.35em] pl-[0.9em] text-[0.2em] font-bold tracking-[0.12em] text-red">
          ACCESSORIES | WEARS
        </span>
      )}
    </span>
  );
}
