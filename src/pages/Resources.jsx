import { useState } from "react";
import { Plus, ExternalLink, Trash2 } from "lucide-react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";

export default function Resources() {
  const { resources, addResource, removeResource } = useStore();
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [tag, setTag] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    addResource({ title, url, tag });
    setTitle("");
    setUrl("");
    setTag("");
  }

  const inputClass = "rounded-md border px-2 py-1.5 text-sm";
  const inputStyle = { borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Resources
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Curated links and reading library.
        </p>
      </div>

      <Card>
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-4 gap-2">
          <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} style={inputStyle} />
          <input placeholder="https://..." value={url} onChange={(e) => setUrl(e.target.value)} className={`${inputClass} sm:col-span-2`} style={inputStyle} />
          <input placeholder="Tag" value={tag} onChange={(e) => setTag(e.target.value)} className={inputClass} style={inputStyle} />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 text-sm font-medium px-3 py-1.5 rounded-md sm:col-start-4"
            style={{ background: "var(--series-1)", color: "#fff" }}
          >
            <Plus size={14} /> Add resource
          </button>
        </form>
      </Card>

      <Card>
        {resources.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            No resources yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {resources.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium"
                    style={{ color: "var(--series-1)" }}
                  >
                    {r.title} <ExternalLink size={12} />
                  </a>
                  {r.tag && (
                    <span
                      className="ml-2 text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "var(--surface-page)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}
                    >
                      {r.tag}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeResource(r.id)}
                  style={{ color: "var(--status-critical)" }}
                  aria-label="Remove resource"
                  className="shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
