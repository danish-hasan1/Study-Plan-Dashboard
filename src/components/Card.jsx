export default function Card({ title, icon: Icon, action, children, className = "", hoverable = false }) {
  return (
    <div
      className={`ecos-card ${hoverable ? "ecos-card--hoverable" : ""} rounded-2xl border p-5 ${className}`}
      style={{ background: "var(--surface-1)", borderColor: "var(--border)" }}
    >
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && (
            <h2
              className="text-sm font-semibold tracking-wide flex items-center gap-2"
              style={{ color: "var(--text-primary)" }}
            >
              {Icon && <Icon size={15} style={{ color: "var(--text-muted)" }} />}
              {title}
            </h2>
          )}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
