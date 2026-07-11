import { useRef, useState } from "react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";

const MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
];

export default function Settings() {
  const { settings, updateSettings, exportData, importData, resetData } = useStore();
  const [showKey, setShowKey] = useState(false);
  const [importError, setImportError] = useState("");
  const fileInputRef = useRef(null);

  function handleExport() {
    const json = exportData();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ecos-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError("");
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importData(reader.result);
      } catch {
        setImportError("Could not parse that file — is it a valid ECOS export?");
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Settings
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Configure your AI coach and manage your data.
        </p>
      </div>

      <Card title="Groq API">
        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
          Get a free API key at{" "}
          <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer" className="underline" style={{ color: "var(--series-1)" }}>
            console.groq.com/keys
          </a>
          . It's stored only in this browser's local storage and sent directly to Groq —
          never to any other server.
        </p>
        <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
          API key
        </label>
        <div className="flex gap-2">
          <input
            type={showKey ? "text" : "password"}
            value={settings.groqApiKey}
            onChange={(e) => updateSettings({ groqApiKey: e.target.value })}
            placeholder="gsk_..."
            className="flex-1 rounded-md border px-3 py-2 text-sm font-mono"
            style={{ borderColor: "var(--border)", background: "var(--surface-page)", color: "var(--text-primary)" }}
          />
          <button
            type="button"
            onClick={() => setShowKey((s) => !s)}
            className="text-xs px-3 rounded-md border"
            style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
          >
            {showKey ? "Hide" : "Show"}
          </button>
        </div>

        <label className="block text-xs mb-1.5 mt-4" style={{ color: "var(--text-muted)" }}>
          Model
        </label>
        <select
          value={settings.model}
          onChange={(e) => updateSettings({ model: e.target.value })}
          className="w-full rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: "var(--border)", background: "var(--surface-page)", color: "var(--text-primary)" }}
        >
          {MODELS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </Card>

      <Card title="Data">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="text-sm font-medium px-3 py-1.5 rounded-md border"
            style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
          >
            Export data (JSON)
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-sm font-medium px-3 py-1.5 rounded-md border"
            style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
          >
            Import data
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Reset all data back to the seed roadmap? This cannot be undone.")) {
                resetData();
              }
            }}
            className="text-sm font-medium px-3 py-1.5 rounded-md"
            style={{ background: "var(--status-critical)", color: "#fff" }}
          >
            Reset to seed data
          </button>
        </div>
        {importError && (
          <p className="text-xs mt-2" style={{ color: "var(--status-critical)" }}>
            {importError}
          </p>
        )}
      </Card>
    </div>
  );
}
