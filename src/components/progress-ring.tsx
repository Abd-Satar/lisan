/** Circular progress for the daily goal. The number in the middle carries the value, so colour is never the only cue. */
export function ProgressRing({
  value,
  max,
  label,
  ofLabel,
  size = 112,
}: {
  value: number;
  max: number;
  /** Accessible description, e.g. "2 of 3 exercises completed today". */
  label: string;
  /** The caption under the number, e.g. "of 3". */
  ofLabel: string;
  size?: number;
}) {
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const ratio = max > 0 ? Math.min(value / max, 1) : 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      {/* Mirrored in right-to-left layouts, so the ring fills in the reading direction. */}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} className="rtl:-scale-x-100">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-sunken)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-series-1)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - ratio)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.2, 0.7, 0.2, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl leading-none font-semibold">{value}</span>
        <span className="mt-1 text-xs text-muted">{ofLabel}</span>
      </div>
    </div>
  );
}
