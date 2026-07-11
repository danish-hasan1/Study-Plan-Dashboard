import { useId } from "react";

function statusColor(value) {
  if (value >= 70) return "var(--status-good)";
  if (value >= 40) return "var(--status-warning)";
  return "var(--status-critical)";
}

function statusLabel(value) {
  if (value >= 70) return "On track";
  if (value >= 40) return "Building";
  return "Early stage";
}

export default function Gauge({ value, label = "Executive Readiness", size = 200 }) {
  const filterId = useId();
  const pct = Math.max(0, Math.min(100, value));
  const radius = size / 2 - 14;
  const circumference = Math.PI * radius; // semicircle
  const offset = circumference * (1 - pct / 100);
  const color = statusColor(pct);

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        <defs>
          <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="1" stdDeviation="2.5" floodColor={color} floodOpacity="0.35" />
          </filter>
        </defs>
        <path
          d={`M 14 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 14} ${size / 2}`}
          fill="none"
          stroke="var(--grid)"
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d={`M 14 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 14} ${size / 2}`}
          fill="none"
          stroke={color}
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          filter={`url(#${filterId})`}
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
        <text
          x={size / 2}
          y={size / 2 - 6}
          textAnchor="middle"
          fontSize={size * 0.19}
          fontWeight={700}
          fill="var(--text-primary)"
          className="tabular-nums"
        >
          {pct}%
        </text>
      </svg>
      <div className="flex items-center gap-2 mt-1">
        <span className="inline-block w-2 h-2 rounded-full" style={{ background: color }} aria-hidden="true" />
        <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {label} · {statusLabel(pct)}
        </span>
      </div>
    </div>
  );
}
