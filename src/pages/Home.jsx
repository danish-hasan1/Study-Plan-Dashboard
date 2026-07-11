import { Link } from "react-router-dom";
import { ArrowRight, Flame } from "lucide-react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import Gauge from "../components/Gauge";
import DailyInsight from "../components/DailyInsight";

export default function Home() {
  const { courses, phases, currentCourse, overallReadiness, user, weeklyReviews } = useStore();
  const current = currentCourse();
  const phase = current ? phases.find((p) => p.id === current.phaseId) : null;

  const nextCourse = courses.find(
    (c) => c.status === "not-started" && (!current || c.id !== current.id)
  );

  const latestGoals = weeklyReviews[0]?.nextWeekGoals;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Welcome back, {user.name}
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Target: {user.targetRole}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Current Course" className="lg:col-span-2">
          {current ? (
            <div>
              <div className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
                {phase?.name}
              </div>
              <div className="text-lg font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
                {current.title}
              </div>
              <ProgressBar value={current.progress} showLabel />
              <Link
                to={`/course/${current.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium mt-4"
                style={{ color: "var(--series-1)" }}
              >
                Resume course <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              All courses complete — great work.
            </p>
          )}
        </Card>

        <Card title="Executive Readiness">
          <div className="flex justify-center">
            <Gauge value={overallReadiness()} />
          </div>
          <Link
            to="/readiness"
            className="flex items-center justify-center gap-1.5 text-sm font-medium mt-2"
            style={{ color: "var(--series-1)" }}
          >
            View breakdown <ArrowRight size={14} />
          </Link>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Next Milestone" className="lg:col-span-1">
          {nextCourse ? (
            <div>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                Next up in your roadmap:
              </p>
              <p className="text-base font-semibold mt-1" style={{ color: "var(--text-primary)" }}>
                {nextCourse.title}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                ~{nextCourse.estHours}h estimated
              </p>
            </div>
          ) : (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              No upcoming milestone queued.
            </p>
          )}
        </Card>

        <Card title="Weekly Goals" className="lg:col-span-1">
          {latestGoals ? (
            <p className="text-sm whitespace-pre-wrap" style={{ color: "var(--text-primary)" }}>
              {latestGoals}
            </p>
          ) : (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              No goals set yet.{" "}
              <Link to="/weekly-review" className="underline" style={{ color: "var(--series-1)" }}>
                Start this week's review
              </Link>
              .
            </p>
          )}
        </Card>

        <Card
          title="AI Insight of the Day"
          action={<Flame size={16} style={{ color: "var(--status-warning)" }} />}
          className="lg:col-span-1"
        >
          <DailyInsight />
        </Card>
      </div>
    </div>
  );
}
