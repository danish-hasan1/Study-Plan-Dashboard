import { Link } from "react-router-dom";
import { ChevronRight, Clock } from "lucide-react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import StatusBadge from "../components/StatusBadge";

export default function LearningHub() {
  const { phases, courses } = useStore();
  const sortedPhases = [...phases].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Learning Hub
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Your roadmap, phase by phase.
        </p>
      </div>

      {sortedPhases.map((phase) => {
        const phaseCourses = courses.filter((c) => c.phaseId === phase.id);
        if (phaseCourses.length === 0) return null;
        const avgProgress = Math.round(
          phaseCourses.reduce((sum, c) => sum + c.progress, 0) / phaseCourses.length
        );

        return (
          <Card key={phase.id}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                  Phase {phase.order}
                </div>
                <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
                  {phase.name}
                </h2>
              </div>
              <div className="w-32">
                <ProgressBar value={avgProgress} showLabel />
              </div>
            </div>

            <div className="space-y-1">
              {phaseCourses.map((course) => (
                <Link
                  key={course.id}
                  to={`/course/${course.id}`}
                  className="flex items-center justify-between px-3 py-3 rounded-lg transition-all duration-150 hover:bg-[var(--surface-page)] hover:translate-x-0.5"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate" style={{ color: "var(--text-primary)" }}>
                      {course.title}
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <StatusBadge status={course.status} />
                      <span
                        className="inline-flex items-center gap-1 text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <Clock size={12} />
                        {course.actualHours}/{course.estHours}h
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    <div className="w-24 hidden sm:block">
                      <ProgressBar value={course.progress} />
                    </div>
                    <ChevronRight size={16} style={{ color: "var(--text-muted)" }} />
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
