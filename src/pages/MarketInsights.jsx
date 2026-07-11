import { useState } from "react";
import { Link } from "react-router-dom";
import { Send, Sparkles, TrendingUp, Target, Loader2 } from "lucide-react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";
import {
  groqChat,
  buildContextSnapshot,
  SYSTEM_PROMPT_COACH,
  SYSTEM_PROMPT_MARKET,
} from "../lib/groq";

function NoKeyNotice() {
  return (
    <Card>
      <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
        Add your Groq API key in{" "}
        <Link to="/settings" className="underline" style={{ color: "var(--series-1)" }}>
          Settings
        </Link>{" "}
        to unlock market pulses, gap analysis, and the AI coach chat.
      </p>
    </Card>
  );
}

function MarketPulseSection() {
  const store = useStore();
  const { settings, marketInsights, addMarketInsight } = store;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const pulses = marketInsights.filter((m) => m.type === "pulse");

  async function generate() {
    setLoading(true);
    setError("");
    try {
      const snapshot = buildContextSnapshot(store);
      const content = await groqChat({
        apiKey: settings.groqApiKey,
        model: settings.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT_MARKET },
          {
            role: "user",
            content: `My current readiness snapshot:\n${JSON.stringify(snapshot, null, 2)}\n\nGenerate today's market pulse.`,
          },
        ],
      });
      addMarketInsight({ type: "pulse", content });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card
      title="Market Pulse"
      action={
        <button
          type="button"
          onClick={generate}
          disabled={loading}
          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg"
          style={{ background: "var(--series-1)", color: "#fff", opacity: loading ? 0.6 : 1 }}
        >
          {loading ? <Loader2 size={12} className="animate-spin" /> : <TrendingUp size={12} />}
          Generate pulse
        </button>
      }
    >
      {error && (
        <p className="text-xs mb-2" style={{ color: "var(--status-critical)" }}>
          {error}
        </p>
      )}
      {pulses.length === 0 ? (
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          No market pulse yet — generate one to see in-demand skills, hiring trends, and salary
          context for Director / Global Head of TA roles.
        </p>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {pulses.map((p) => (
            <div key={p.id} style={{ borderTop: "1px solid var(--border)" }} className="pt-3 first:border-0 first:pt-0">
              <p className="text-xs mb-1.5 tabular-nums" style={{ color: "var(--text-muted)" }}>
                {new Date(p.generatedAt).toLocaleString()}
              </p>
              <p className="text-sm whitespace-pre-wrap" style={{ color: "var(--text-primary)" }}>
                {p.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

function GapAnalysisSection() {
  const store = useStore();
  const { settings, marketInsights, addMarketInsight } = store;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const gaps = marketInsights.filter((m) => m.type === "gap");
  const latestPulse = marketInsights.find((m) => m.type === "pulse");

  async function generate() {
    setLoading(true);
    setError("");
    try {
      const snapshot = buildContextSnapshot(store);
      const content = await groqChat({
        apiKey: settings.groqApiKey,
        model: settings.model,
        messages: [
          {
            role: "system",
            content:
              "You compare a user's executive-readiness capability scores against current market demand for their target role, then list the top 3 gaps ranked by impact, each with one concrete action to close it. Be concise — bullet points only.",
          },
          {
            role: "user",
            content: `My readiness snapshot:\n${JSON.stringify(snapshot, null, 2)}\n\nMost recent market pulse:\n${
              latestPulse ? latestPulse.content : "(none generated yet — use general knowledge of the target role)"
            }`,
          },
        ],
      });
      addMarketInsight({ type: "gap", content });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card
      title="Gap Analysis"
      action={
        <button
          type="button"
          onClick={generate}
          disabled={loading}
          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border"
          style={{ borderColor: "var(--border)", color: "var(--text-primary)", opacity: loading ? 0.6 : 1 }}
        >
          {loading ? <Loader2 size={12} className="animate-spin" /> : <Target size={12} />}
          Run gap analysis
        </button>
      }
    >
      {error && (
        <p className="text-xs mb-2" style={{ color: "var(--status-critical)" }}>
          {error}
        </p>
      )}
      {gaps.length === 0 ? (
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Compares your readiness scores to the market pulse and ranks your biggest gaps.
        </p>
      ) : (
        <p className="text-sm whitespace-pre-wrap" style={{ color: "var(--text-primary)" }}>
          {gaps[0].content}
        </p>
      )}
    </Card>
  );
}

function CoachChatSection() {
  const store = useStore();
  const { settings } = store;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function send(e) {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const userMessage = { role: "user", content: input };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError("");
    try {
      const snapshot = buildContextSnapshot(store);
      const reply = await groqChat({
        apiKey: settings.groqApiKey,
        model: settings.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT_COACH },
          { role: "system", content: `Current progress snapshot:\n${JSON.stringify(snapshot)}` },
          ...nextMessages,
        ],
      });
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch (e2) {
      setError(e2.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card title="Coach Chat">
      <div className="flex flex-col h-96">
        <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1">
          {messages.length === 0 && (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Ask anything — e.g. "What should I focus on this month?" or "How do I explain my AI
              gap in an interview?"
            </p>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className="max-w-[85%] rounded-lg px-3 py-2 text-sm whitespace-pre-wrap"
                style={{
                  background: m.role === "user" ? "var(--series-1)" : "var(--surface-page)",
                  color: m.role === "user" ? "#fff" : "var(--text-primary)",
                }}
              >
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div
                className="rounded-lg px-3 py-2 text-sm inline-flex items-center gap-1.5"
                style={{ background: "var(--surface-page)", color: "var(--text-secondary)" }}
              >
                <Loader2 size={12} className="animate-spin" /> Thinking...
              </div>
            </div>
          )}
        </div>
        {error && (
          <p className="text-xs mb-2" style={{ color: "var(--status-critical)" }}>
            {error}
          </p>
        )}
        <form onSubmit={send} className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message your coach..."
            className="flex-1 rounded-md border px-3 py-2 text-sm"
            style={{ borderColor: "var(--border)", background: "var(--surface-page)", color: "var(--text-primary)" }}
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-md"
            style={{ background: "var(--series-1)", color: "#fff", opacity: loading ? 0.6 : 1 }}
          >
            <Send size={14} />
          </button>
        </form>
      </div>
    </Card>
  );
}

export default function MarketInsights() {
  const { settings } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
          <Sparkles size={22} style={{ color: "var(--series-5)" }} />
          Market Insights & AI Coach
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Live, Groq-powered market intelligence and coaching grounded in your real progress.
        </p>
      </div>

      {!settings.groqApiKey && <NoKeyNotice />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MarketPulseSection />
        <GapAnalysisSection />
      </div>

      <CoachChatSection />
    </div>
  );
}
