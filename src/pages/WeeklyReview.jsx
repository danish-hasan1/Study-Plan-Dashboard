import { useState } from "react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";

const FIELD_STYLE = { borderColor: "var(--border)", background: "var(--surface-page)", color: "var(--text-primary)" };

export default function WeeklyReview() {
  const { weeklyReviews, addWeeklyReview, overallReadiness } = useStore();
  const [wins, setWins] = useState("");
  const [blockers, setBlockers] = useState("");
  const [nextWeekGoals, setNextWeekGoals] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!wins.trim() && !blockers.trim() && !nextWeekGoals.trim()) return;
    addWeeklyReview({
      weekOf: new Date().toISOString().slice(0, 10),
      wins,
      blockers,
      nextWeekGoals,
      readinessSnapshot: overallReadiness(),
    });
    setWins("");
    setBlockers("");
    setNextWeekGoals("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Weekly Review
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          A short weekly checkpoint. Aim for ≥ 90% adherence.
        </p>
      </div>

      <Card title="This Week">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
              Wins
            </label>
            <textarea value={wins} onChange={(e) => setWins(e.target.value)} rows={2} className="w-full rounded-md border px-3 py-2 text-sm" style={FIELD_STYLE} />
          </div>
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
              Blockers
            </label>
            <textarea value={blockers} onChange={(e) => setBlockers(e.target.value)} rows={2} className="w-full rounded-md border px-3 py-2 text-sm" style={FIELD_STYLE} />
          </div>
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
              Goals for next week
            </label>
            <textarea value={nextWeekGoals} onChange={(e) => setNextWeekGoals(e.target.value)} rows={2} className="w-full rounded-md border px-3 py-2 text-sm" style={FIELD_STYLE} />
          </div>
          <button
            type="submit"
            className="text-sm font-medium px-4 py-2 rounded-md"
            style={{ background: "var(--series-1)", color: "#fff" }}
          >
            Save weekly review
          </button>
        </form>
      </Card>

      <Card title="History">
        {weeklyReviews.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            No reviews logged yet.
          </p>
        ) : (
          <div className="space-y-4">
            {weeklyReviews.map((r) => (
              <div key={r.id} style={{ borderTop: "1px solid var(--border)" }} className="pt-4 first:border-0 first:pt-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                    Week of {r.weekOf}
                  </span>
                  <span className="text-xs tabular-nums" style={{ color: "var(--text-muted)" }}>
                    Readiness: {r.readinessSnapshot}%
                  </span>
                </div>
                {r.wins && <p className="text-sm" style={{ color: "var(--text-secondary)" }}><strong>Wins:</strong> {r.wins}</p>}
                {r.blockers && <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}><strong>Blockers:</strong> {r.blockers}</p>}
                {r.nextWeekGoals && <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}><strong>Next:</strong> {r.nextWeekGoals}</p>}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
