import { useState } from "react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";

const FIELD_STYLE = { borderColor: "var(--border)", background: "var(--surface-page)", color: "var(--text-primary)" };

export default function QuarterlyReview() {
  const { quarterlyReviews, addQuarterlyReview, overallReadiness } = useStore();
  const [summary, setSummary] = useState("");
  const [milestonesHit, setMilestonesHit] = useState("");
  const [adjustedPlan, setAdjustedPlan] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!summary.trim() && !milestonesHit.trim() && !adjustedPlan.trim()) return;
    const now = new Date();
    addQuarterlyReview({
      quarterOf: `Q${Math.floor(now.getMonth() / 3) + 1} ${now.getFullYear()}`,
      summary,
      milestonesHit,
      adjustedPlan,
      readinessSnapshot: overallReadiness(),
    });
    setSummary("");
    setMilestonesHit("");
    setAdjustedPlan("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Quarterly Review
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Step back, assess the roadmap, and adjust course.
        </p>
      </div>

      <Card title="This Quarter">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
              Summary
            </label>
            <textarea value={summary} onChange={(e) => setSummary(e.target.value)} rows={3} className="w-full rounded-md border px-3 py-2 text-sm" style={FIELD_STYLE} />
          </div>
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
              Milestones hit
            </label>
            <textarea value={milestonesHit} onChange={(e) => setMilestonesHit(e.target.value)} rows={2} className="w-full rounded-md border px-3 py-2 text-sm" style={FIELD_STYLE} />
          </div>
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
              Adjusted plan for next quarter
            </label>
            <textarea value={adjustedPlan} onChange={(e) => setAdjustedPlan(e.target.value)} rows={2} className="w-full rounded-md border px-3 py-2 text-sm" style={FIELD_STYLE} />
          </div>
          <button
            type="submit"
            className="text-sm font-medium px-4 py-2 rounded-md"
            style={{ background: "var(--series-1)", color: "#fff" }}
          >
            Save quarterly review
          </button>
        </form>
      </Card>

      <Card title="History">
        {quarterlyReviews.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            No reviews logged yet.
          </p>
        ) : (
          <div className="space-y-4">
            {quarterlyReviews.map((r) => (
              <div key={r.id} style={{ borderTop: "1px solid var(--border)" }} className="pt-4 first:border-0 first:pt-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                    {r.quarterOf}
                  </span>
                  <span className="text-xs tabular-nums" style={{ color: "var(--text-muted)" }}>
                    Readiness: {r.readinessSnapshot}%
                  </span>
                </div>
                {r.summary && <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{r.summary}</p>}
                {r.milestonesHit && <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}><strong>Milestones:</strong> {r.milestonesHit}</p>}
                {r.adjustedPlan && <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}><strong>Next:</strong> {r.adjustedPlan}</p>}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
