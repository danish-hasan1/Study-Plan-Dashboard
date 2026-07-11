import { useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Home,
  BookOpen,
  FolderKanban,
  Gauge as GaugeIcon,
  Compass,
  Sparkles,
  Library,
  NotebookPen,
  CalendarCheck,
  CalendarRange,
  Settings as SettingsIcon,
  Sun,
  Moon,
} from "lucide-react";
import { useStore } from "../store/useStore";

const NAV = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/learning", label: "Learning Hub", icon: BookOpen },
  { to: "/portfolio", label: "Portfolio", icon: FolderKanban },
  { to: "/readiness", label: "Executive Readiness", icon: GaugeIcon },
  { to: "/career", label: "Career Roadmap", icon: Compass },
  { to: "/insights", label: "Market Insights & AI Coach", icon: Sparkles },
  { to: "/resources", label: "Resources", icon: Library },
  { to: "/notes", label: "Notes", icon: NotebookPen },
  { to: "/weekly-review", label: "Weekly Review", icon: CalendarCheck },
  { to: "/quarterly-review", label: "Quarterly Review", icon: CalendarRange },
  { to: "/settings", label: "Settings", icon: SettingsIcon },
];

function ThemeToggle() {
  const { settings, updateSettings } = useStore();
  const theme = settings.theme || "light";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <button
      type="button"
      onClick={() => updateSettings({ theme: theme === "light" ? "dark" : "light" })}
      className="inline-flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg border w-full justify-center"
      style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
      aria-label="Toggle color theme"
    >
      {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
      {theme === "light" ? "Dark mode" : "Light mode"}
    </button>
  );
}

export default function Layout() {
  return (
    <div className="flex min-h-screen">
      <aside
        className="w-64 shrink-0 border-r flex flex-col"
        style={{ background: "var(--surface-1)", borderColor: "var(--border)" }}
      >
        <div className="px-5 py-5">
          <div className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
            ECOS
          </div>
          <div className="text-xs" style={{ color: "var(--text-muted)" }}>
            Executive Career Operating System
          </div>
        </div>
        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto pb-4">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? "font-semibold" : ""
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? "var(--series-1)" : "transparent",
                color: isActive ? "#fff" : "var(--text-secondary)",
              })}
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-3 pb-5">
          <ThemeToggle />
        </div>
      </aside>
      <main className="flex-1 min-w-0">
        <div className="max-w-6xl mx-auto px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
