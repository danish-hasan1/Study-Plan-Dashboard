import { CheckCircle2, Circle, CircleDot } from "lucide-react";

const CONFIG = {
  "not-started": { color: "var(--text-muted)", label: "Not started", Icon: Circle },
  "in-progress": { color: "var(--status-warning)", label: "In progress", Icon: CircleDot },
  done: { color: "var(--status-good)", label: "Done", Icon: CheckCircle2 },
};

export default function StatusBadge({ status }) {
  const cfg = CONFIG[status] || CONFIG["not-started"];
  const { Icon } = cfg;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: cfg.color }}>
      <Icon size={14} />
      {cfg.label}
    </span>
  );
}
