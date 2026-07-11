export default function CapabilityBars({ capabilities }) {
  return (
    <div className="space-y-4">
      {capabilities.map((c) => (
        <div key={c.id}>
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-sm" style={{ color: "var(--text-primary)" }}>
              {c.name}
            </span>
            <span className="text-xs tabular-nums" style={{ color: "var(--text-muted)" }}>
              {c.score}% <span style={{ color: "var(--text-muted)" }}>· weight {Math.round(c.weight * 100)}%</span>
            </span>
          </div>
          <div
            className="w-full rounded-full overflow-hidden"
            style={{ background: "var(--grid)", height: 10 }}
            role="progressbar"
            aria-valuenow={c.score}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={c.name}
          >
            <div
              className="h-full rounded-full"
              style={{ width: `${c.score}%`, background: "var(--series-1)" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
