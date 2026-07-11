import { useStore } from "../store/useStore";
import Card from "../components/Card";
import Gauge from "../components/Gauge";
import CapabilityBars from "../components/CapabilityBars";

export default function ExecutiveReadiness() {
  const { capabilities, overallReadiness, updateCapabilityScore } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Executive Readiness
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Weighted capability model — updates as you progress through courses and portfolio work.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Overall Score" className="flex flex-col items-center justify-center">
          <Gauge value={overallReadiness()} size={220} />
        </Card>

        <Card title="Capability Breakdown" className="lg:col-span-2">
          <CapabilityBars capabilities={capabilities} />
        </Card>
      </div>

      <Card title="Self-Rate a Capability">
        <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
          Scores also update automatically from linked course progress; use this to manually
          calibrate.
        </p>
        <div className="space-y-4">
          {capabilities.map((c) => (
            <div key={c.id} className="flex items-center gap-4">
              <span className="text-sm w-56 shrink-0" style={{ color: "var(--text-primary)" }}>
                {c.name}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={c.score}
                onChange={(e) => updateCapabilityScore(c.id, Number(e.target.value))}
                className="flex-1"
              />
              <span className="text-xs tabular-nums w-10 text-right" style={{ color: "var(--text-secondary)" }}>
                {c.score}%
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
