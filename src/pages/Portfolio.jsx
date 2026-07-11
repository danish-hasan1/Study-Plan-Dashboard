import { useState } from "react";
import { Plus, ExternalLink } from "lucide-react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";

function LinkForm({ projectId, onAdd }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    onAdd(projectId, { title, url });
    setTitle("");
    setUrl("");
  }

  return (
    <form onSubmit={submit} className="flex gap-2 mt-3">
      <input
        placeholder="Link title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 min-w-0 rounded-md border px-2 py-1.5 text-xs"
        style={{ borderColor: "var(--border)", background: "var(--surface-page)", color: "var(--text-primary)" }}
      />
      <input
        placeholder="https://..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="flex-1 min-w-0 rounded-md border px-2 py-1.5 text-xs"
        style={{ borderColor: "var(--border)", background: "var(--surface-page)", color: "var(--text-primary)" }}
      />
      <button
        type="submit"
        className="shrink-0 inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-md"
        style={{ background: "var(--series-1)", color: "#fff" }}
      >
        <Plus size={12} />
      </button>
    </form>
  );
}

export default function Portfolio() {
  const { portfolioProjects, updatePortfolioProject, addPortfolioLink, courses } = useStore();

  const doneCount = portfolioProjects.filter((p) => p.status === "done").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          Portfolio
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          {doneCount} of {portfolioProjects.length} artifacts complete.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {portfolioProjects.map((project) => {
          const linkedCourses = courses.filter((c) => project.courseIds.includes(c.id));
          return (
            <Card key={project.id} hoverable>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  {project.title}
                </h2>
                <select
                  value={project.status}
                  onChange={(e) => updatePortfolioProject(project.id, { status: e.target.value })}
                  className="text-xs rounded-md border px-2 py-1 shrink-0"
                  style={{ borderColor: "var(--border)", background: "var(--surface-page)", color: "var(--text-primary)" }}
                >
                  <option value="not-started">Not started</option>
                  <option value="in-progress">In progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div className="mt-2">
                <StatusBadge status={project.status} />
              </div>

              {linkedCourses.length > 0 && (
                <p className="text-xs mt-3" style={{ color: "var(--text-muted)" }}>
                  Linked: {linkedCourses.map((c) => c.title).join(", ")}
                </p>
              )}

              <div className="flex flex-wrap gap-1.5 mt-3">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: "var(--surface-page)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {project.links.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {project.links.map((l) => (
                    <li key={l.id}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm"
                        style={{ color: "var(--series-1)" }}
                      >
                        {l.title} <ExternalLink size={12} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              <LinkForm projectId={project.id} onAdd={addPortfolioLink} />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
