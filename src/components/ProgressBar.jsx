export default function ProgressBar({ value, color = "var(--series-1)", height = 8, showLabel = false }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex-1 rounded-full overflow-hidden"
        style={{ background: "var(--grid)", height }}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      {showLabel && (
        <span className="text-xs tabular-nums shrink-0" style={{ color: "var(--text-secondary)" }}>
          {pct}%
        </span>
      )}
    </div>
  );
}
