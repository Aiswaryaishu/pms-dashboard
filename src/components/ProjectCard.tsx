import { Link } from "react-router-dom";
import type { Project, Id } from "../types";

/* demo users map (same IDs used everywhere) */
const USER_MAP: Record<Id, { name: string; initials: string }> = {
  u1: { name: "Aiswarya Binu", initials: "AB" },
  u2: { name: "Roshan K", initials: "RK" },
  u3: { name: "Shamnas N", initials: "SN" },
  u4: { name: "Amal M", initials: "AM" },
  u5: { name: "Francis A", initials: "FA" },
};

function completionPercent(project: Project): number {
  if (project.tasks.length === 0) return 0;
  const done = project.tasks.filter((t) => t.status === "Done").length;
  return Math.round((done / project.tasks.length) * 100);
}

export default function ProjectCard({ project }: { project: Project }) {
  const completion = completionPercent(project);
  const assignees = project.assigneeIds.map((id) => USER_MAP[id]).filter(Boolean);

  const visible = assignees.slice(0, 3);
  const extra = assignees.length - visible.length;

  return (
    <Link
      to={`/projects/${project.id}`}
      className="block rounded-2xl border p-5 hover-lift fade-up"
      style={{
        borderColor: "var(--border-soft)",
        background: "var(--bg-card)",
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold truncate">{project.name}</h3>
          <p
            className="mt-1 text-sm truncate"
            style={{ color: "var(--text-secondary)" }}
          >
            {project.description || "No description"}
          </p>
        </div>

        <span
          className="text-xs rounded-full px-2 py-1 shrink-0"
          style={{
            background:
              project.priority === "High"
                ? "rgba(239,68,68,.15)"
                : project.priority === "Medium"
                ? "rgba(245,158,11,.15)"
                : "rgba(34,197,94,.15)",
            color:
              project.priority === "High"
                ? "#ef4444"
                : project.priority === "Medium"
                ? "#f59e0b"
                : "#22c55e",
          }}
        >
          {project.priority}
        </span>
      </div>

      {/* Progress */}
      <div className="mt-4">
        <div className="flex justify-between text-xs mb-1">
          <span style={{ color: "var(--text-secondary)" }}>Progress</span>
          <span>{completion}%</span>
        </div>
        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.08)" }}
        >
          <div
            className="h-full progress-animate"
            style={{
              width: `${completion}%`,
              background: "var(--accent)",
            }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        {/* Avatars */}
        <div className="flex -space-x-2">
          {visible.map((u, i) => (
            <div
              key={i}
              className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium border"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderColor: "var(--border-strong)",
              }}
              title={u.name}
            >
              {u.initials}
            </div>
          ))}

          {extra > 0 && (
            <div
              className="h-8 w-8 rounded-full flex items-center justify-center text-xs border"
              style={{
                background: "rgba(255,255,255,0.04)",
                borderColor: "var(--border-soft)",
                color: "var(--text-secondary)",
              }}
            >
              +{extra}
            </div>
          )}
        </div>

        {/* Status */}
        <span
          className="text-xs rounded-full px-2 py-1"
          style={{
            background:
              project.status === "Completed"
                ? "rgba(34,197,94,.15)"
                : project.status === "In Progress"
                ? "rgba(59,130,246,.15)"
                : project.status === "On Hold"
                ? "rgba(234,179,8,.15)"
                : "rgba(148,163,184,.15)",
            color:
              project.status === "Completed"
                ? "#22c55e"
                : project.status === "In Progress"
                ? "#3b82f6"
                : project.status === "On Hold"
                ? "#eab308"
                : "#94a3b8",
          }}
        >
          {project.status}
        </span>
      </div>
    </Link>
  );
}
