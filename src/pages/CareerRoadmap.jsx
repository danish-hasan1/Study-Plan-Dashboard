import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";
import Gauge from "../components/Gauge";

const STAGES = ["Applied", "Screen", "Interviewing", "Offer", "Rejected"];

function InterviewForm({ onAdd }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [stage, setStage] = useState(STAGES[0]);
  const [date, setDate] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    onAdd({ company, role, stage, date, notes: "" });
    setCompany("");
    setRole("");
    setStage(STAGES[0]);
    setDate("");
  }

  const inputClass = "rounded-md border px-2 py-1.5 text-sm";
  const inputStyle = { borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" };

  return (
    <form onSubmit={submit} className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
      <input placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} className={inputClass} style={inputStyle} />
      <input placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} className={inputClass} style={inputStyle} />
      <select value={stage} onChange={(e) => setStage(e.target.value)} className={inputClass} style={inputStyle}>
        {STAGES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} style={inputStyle} />
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-1 text-sm font-medium px-3 py-1.5 rounded-md"
        style={{ background: "var(--series-1)", color: "#fff" }}
      >
        <Plus size={14} /> Add
      </button>
    </form>
  );
}

export default function CareerRoadmap() {
  const { overallReadiness, interviewTracker, addInterviewEntry, removeInterviewEntry, updateInterviewEntry, marketInsights } =
    useStore();

  const readiness = overallReadiness();
  const latestGap = marketInsights.find((m) => m.type === "gap");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Career Roadmap
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Director / Global Head readiness, interviews in flight, and skill gaps.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Director Readiness" className="flex flex-col items-center justify-center">
          <Gauge value={readiness} label="Director-level readiness" size={220} />
        </Card>

        <Card title="Biggest Skills Gap" className="lg:col-span-2">
          {latestGap ? (
            <p className="text-sm whitespace-pre-wrap" style={{ color: "var(--text-primary)" }}>
              {latestGap.content}
            </p>
          ) : (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Run a Gap Analysis from Market Insights & AI Coach to see how your readiness scores
              compare to what the market wants.
            </p>
          )}
        </Card>
      </div>

      <Card title="Interview Tracker">
        <InterviewForm onAdd={addInterviewEntry} />
        {interviewTracker.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            No interviews logged yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs" style={{ color: "var(--text-muted)" }}>
                  <th className="py-2 pr-4 font-medium">Company</th>
                  <th className="py-2 pr-4 font-medium">Role</th>
                  <th className="py-2 pr-4 font-medium">Stage</th>
                  <th className="py-2 pr-4 font-medium">Date</th>
                  <th className="py-2 pr-4 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {interviewTracker.map((entry) => (
                  <tr key={entry.id} style={{ borderTop: "1px solid var(--border)" }}>
                    <td className="py-2 pr-4" style={{ color: "var(--text-primary)" }}>
                      {entry.company}
                    </td>
                    <td className="py-2 pr-4" style={{ color: "var(--text-primary)" }}>
                      {entry.role}
                    </td>
                    <td className="py-2 pr-4">
                      <select
                        value={entry.stage}
                        onChange={(e) => updateInterviewEntry(entry.id, { stage: e.target.value })}
                        className="text-xs rounded-md border px-1.5 py-1"
                        style={{ borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" }}
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 pr-4 tabular-nums" style={{ color: "var(--text-secondary)" }}>
                      {entry.date || "—"}
                    </td>
                    <td className="py-2 pr-4">
                      <button
                        type="button"
                        onClick={() => removeInterviewEntry(entry.id)}
                        style={{ color: "var(--status-critical)" }}
                        aria-label="Remove"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
