import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Plus, ExternalLink } from "lucide-react";
import { useStore } from "../store/useStore";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import StatusBadge from "../components/StatusBadge";

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const {
    courses,
    phases,
    portfolioProjects,
    updateCourse,
    toggleChecklistItem,
    addResourceToCourse,
  } = useStore();

  const course = courses.find((c) => c.id === courseId);
  const [resourceTitle, setResourceTitle] = useState("");
  const [resourceUrl, setResourceUrl] = useState("");

  if (!course) {
    return (
      <div>
        <p style={{ color: "var(--text-secondary)" }}>Course not found.</p>
        <Link to="/learning" className="text-sm underline" style={{ color: "var(--series-1)" }}>
          Back to Learning Hub
        </Link>
      </div>
    );
  }

  const phase = phases.find((p) => p.id === course.phaseId);
  const portfolioProject = portfolioProjects.find((p) => p.id === course.portfolioProjectId);

  function handleAddResource(e) {
    e.preventDefault();
    if (!resourceTitle.trim() || !resourceUrl.trim()) return;
    addResourceToCourse(course.id, { title: resourceTitle, url: resourceUrl });
    setResourceTitle("");
    setResourceUrl("");
  }

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate("/learning")}
        className="inline-flex items-center gap-1.5 text-sm"
        style={{ color: "var(--text-secondary)" }}
      >
        <ArrowLeft size={14} /> Back to Learning Hub
      </button>

      <div>
        <div className="text-xs uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          {phase?.name}
        </div>
        <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--text-primary)" }}>
          {course.title}
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          {course.provider}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Progress" className="lg:col-span-2">
          <div className="flex items-center gap-4 mb-4">
            <StatusBadge status={course.status} />
            <select
              value={course.status}
              onChange={(e) => {
                const status = e.target.value;
                updateCourse(course.id, {
                  status,
                  progress: status === "done" ? 100 : course.progress,
                });
              }}
              className="text-xs rounded-md border px-2 py-1"
              style={{ borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" }}
            >
              <option value="not-started">Not started</option>
              <option value="in-progress">In progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
            Progress: {course.progress}%
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={course.progress}
            onChange={(e) => updateCourse(course.id, { progress: Number(e.target.value) })}
            className="w-full"
          />
          <div className="mt-2">
            <ProgressBar value={course.progress} />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-5">
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
                Estimated hours
              </label>
              <input
                type="number"
                value={course.estHours}
                onChange={(e) => updateCourse(course.id, { estHours: Number(e.target.value) })}
                className="w-full rounded-md border px-2 py-1.5 text-sm"
                style={{ borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" }}
              />
            </div>
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
                Actual hours
              </label>
              <input
                type="number"
                value={course.actualHours}
                onChange={(e) => updateCourse(course.id, { actualHours: Number(e.target.value) })}
                className="w-full rounded-md border px-2 py-1.5 text-sm"
                style={{ borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" }}
              />
            </div>
          </div>
        </Card>

        <Card title="Linked Portfolio Artifact">
          {portfolioProject ? (
            <Link
              to="/portfolio"
              className="flex items-center justify-between text-sm font-medium"
              style={{ color: "var(--series-1)" }}
            >
              {portfolioProject.title}
              <ExternalLink size={14} />
            </Link>
          ) : (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              No portfolio artifact linked.
            </p>
          )}
        </Card>
      </div>

      <Card title="Completion Checklist">
        {course.checklist.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            No checklist items yet.
          </p>
        ) : (
          <ul className="space-y-2">
            {course.checklist.map((item) => (
              <li key={item.id} className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleChecklistItem(course.id, item.id)}
                  className="w-4 h-4"
                />
                <span
                  className="text-sm"
                  style={{
                    color: item.done ? "var(--text-muted)" : "var(--text-primary)",
                    textDecoration: item.done ? "line-through" : "none",
                  }}
                >
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Resources">
        <ul className="space-y-2 mb-4">
          {course.resources.map((r) => (
            <li key={r.id}>
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm"
                style={{ color: "var(--series-1)" }}
              >
                {r.title} <ExternalLink size={12} />
              </a>
            </li>
          ))}
        </ul>
        <form onSubmit={handleAddResource} className="flex gap-2 flex-wrap">
          <input
            placeholder="Title"
            value={resourceTitle}
            onChange={(e) => setResourceTitle(e.target.value)}
            className="flex-1 min-w-[140px] rounded-md border px-2 py-1.5 text-sm"
            style={{ borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" }}
          />
          <input
            placeholder="https://..."
            value={resourceUrl}
            onChange={(e) => setResourceUrl(e.target.value)}
            className="flex-[2] min-w-[180px] rounded-md border px-2 py-1.5 text-sm"
            style={{ borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" }}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 text-sm font-medium px-3 py-1.5 rounded-md"
            style={{ background: "var(--series-1)", color: "#fff" }}
          >
            <Plus size={14} /> Add
          </button>
        </form>
      </Card>

      <Card title="Notes">
        <textarea
          value={course.notes}
          onChange={(e) => updateCourse(course.id, { notes: e.target.value })}
          rows={4}
          placeholder="Freeform notes for this course..."
          className="w-full rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" }}
        />
      </Card>

      <Card title="Reflection">
        <textarea
          value={course.reflection}
          onChange={(e) => updateCourse(course.id, { reflection: e.target.value })}
          rows={4}
          placeholder="What did you learn? How does this move you toward Director-level readiness?"
          className="w-full rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: "var(--border)", background: "var(--surface-1)", color: "var(--text-primary)" }}
        />
      </Card>
    </div>
  );
}
