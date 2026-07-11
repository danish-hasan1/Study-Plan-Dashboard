const VARIANTS = {
  primary: { background: "var(--series-1)", color: "#fff", border: "transparent" },
  secondary: { background: "transparent", color: "var(--text-primary)", border: "var(--border)" },
  ghost: { background: "transparent", color: "var(--text-secondary)", border: "transparent" },
  danger: { background: "var(--status-critical)", color: "#fff", border: "transparent" },
};

export default function Button({
  children,
  variant = "primary",
  icon: Icon,
  size = "md",
  className = "",
  ...props
}) {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const sizeClasses = size === "sm" ? "text-xs px-2.5 py-1.5" : "text-sm px-3.5 py-2";
  const hoverClass =
    variant === "primary" || variant === "danger"
      ? "hover:brightness-110"
      : "hover:bg-[var(--surface-page)]";

  return (
    <button
      type={props.type || "button"}
      className={`inline-flex items-center justify-center gap-1.5 font-medium rounded-lg border transition-all duration-150 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none ${hoverClass} ${sizeClasses} ${className}`}
      style={{ background: v.background, color: v.color, borderColor: v.border }}
      {...props}
    >
      {Icon && <Icon size={size === "sm" ? 12 : 14} />}
      {children}
    </button>
  );
}
