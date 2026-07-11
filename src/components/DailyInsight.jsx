import { useEffect, useState } from "react";
import { Sparkles, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import { groqChat, buildContextSnapshot, SYSTEM_PROMPT_COACH } from "../lib/groq";

const CACHE_KEY = "ecos-daily-insight";

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export default function DailyInsight() {
  const store = useStore();
  const { settings } = store;
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (cached && cached.date === todayKey()) {
      setContent(cached.content);
    }
  }, []);

  async function generate() {
    setLoading(true);
    setError("");
    try {
      const snapshot = buildContextSnapshot(store);
      const reply = await groqChat({
        apiKey: settings.groqApiKey,
        model: settings.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT_COACH },
          {
            role: "user",
            content: `Here is my current progress snapshot as JSON:\n${JSON.stringify(
              snapshot,
              null,
              2
            )}\n\nGive me one specific, high-leverage "next best action" for today. 2-3 sentences, no preamble.`,
          },
        ],
      });
      setContent(reply);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ date: todayKey(), content: reply }));
    } catch (e) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (!settings.groqApiKey) {
    return (
      <div className="flex items-start gap-3">
        <Sparkles size={18} style={{ color: "var(--series-5)" }} className="mt-0.5 shrink-0" />
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Add your Groq API key in{" "}
          <Link to="/settings" className="underline" style={{ color: "var(--series-1)" }}>
            Settings
          </Link>{" "}
          to get an AI-generated next-best-action here every day.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-start gap-3">
        <Sparkles size={18} style={{ color: "var(--series-5)" }} className="mt-0.5 shrink-0" />
        <div className="flex-1">
          {content ? (
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
              {content}
            </p>
          ) : (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {loading ? "Thinking..." : "Generate today's next-best-action from your live progress."}
            </p>
          )}
          {error && (
            <p className="text-xs mt-1" style={{ color: "var(--status-critical)" }}>
              {error}
            </p>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={generate}
        disabled={loading}
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border disabled:opacity-50"
        style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
      >
        <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
        {content ? "Regenerate" : "Generate insight"}
      </button>
    </div>
  );
}
