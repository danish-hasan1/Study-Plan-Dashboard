export default function StatTile({ icon: Icon, label, value, accent = "var(--series-1)" }) {
  return (
    <div
      className="ecos-card rounded-2xl border p-4 flex items-center gap-3.5"
      style={{ background: "var(--surface-1)", borderColor: "var(--border)" }}
    >
      <div
        className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)` }}
      >
        <Icon size={18} style={{ color: accent }} />
      </div>
      <div className="min-w-0">
        <div className="text-xl font-bold tabular-nums leading-tight" style={{ color: "var(--text-primary)" }}>
          {value}
        </div>
        <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
          {label}
        </div>
      </div>
    </div>
  );
}
