import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";

export default function Notes() {
  const { globalNotes, addGlobalNote, removeGlobalNote } = useStore();
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    addGlobalNote(text);
    setText("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Notes
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Freeform notes not tied to a specific course.
        </p>
      </div>

      <Card>
        <form onSubmit={submit} className="flex flex-col gap-2">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Jot something down..."
            className="w-full rounded-md border px-3 py-2 text-sm"
            style={{ borderColor: "var(--border)", background: "var(--surface-page)", color: "var(--text-primary)" }}
          />
          <button
            type="submit"
            className="self-end inline-flex items-center gap-1 text-sm font-medium px-3 py-1.5 rounded-md"
            style={{ background: "var(--series-1)", color: "#fff" }}
          >
            <Plus size={14} /> Add note
          </button>
        </form>
      </Card>

      <div className="space-y-3">
        {globalNotes.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            No notes yet.
          </p>
        ) : (
          globalNotes.map((n) => (
            <Card key={n.id}>
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm whitespace-pre-wrap" style={{ color: "var(--text-primary)" }}>
                  {n.text}
                </p>
                <button
                  type="button"
                  onClick={() => removeGlobalNote(n.id)}
                  style={{ color: "var(--status-critical)" }}
                  aria-label="Delete note"
                  className="shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
                {new Date(n.createdAt).toLocaleString()}
              </p>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
