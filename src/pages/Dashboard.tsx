import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import Modal from "../components/ui/Modal";
import ProjectForm from "../components/project/ProjectForm";
import { useAppDispatch, useAppState } from "../app/store";
import type { Project } from "../types";

/* -------------------------
   Helpers
-------------------------- */

function avgCompletion(list: Project[]) {
  const tasks = list.flatMap((p) => p.tasks);
  if (tasks.length === 0) return 0;
  const done = tasks.filter((t) => t.status === "Done").length;
  return Math.round((done / tasks.length) * 100);
}

function statusCount(list: Project[], status: Project["status"]) {
  return list.filter((p) => p.status === status).length;
}

function dueSoon(list: Project[]) {
  const now = new Date();
  const in7 = new Date();
  in7.setDate(now.getDate() + 7);

  return list.filter((p) => {
    const d = new Date(p.endDate + "T00:00:00");
    return d >= now && d <= in7;
  }).length;
}

/* -------------------------
   Dashboard
-------------------------- */

export default function Dashboard() {
  const { projects } = useAppState();
  const dispatch = useAppDispatch();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "priority">("date");

  /* Stats */
  const total = projects.length;
  const inProgress = statusCount(projects, "In Progress");
  const planned = statusCount(projects, "Planned");
  const completed = statusCount(projects, "Completed");
  const avg = avgCompletion(projects);
  const soon = dueSoon(projects);

  /* Chart data */
  const bars = [
    { label: "Planned", value: planned },
    { label: "In Progress", value: inProgress },
    { label: "Completed", value: completed },
  ];
  const max = Math.max(1, ...bars.map((b) => b.value));

  /* Filter + Sort */
  const visibleProjects = projects
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "date") {
        return (
          new Date(a.endDate).getTime() -
          new Date(b.endDate).getTime()
        );
      }

      const order: Record<Project["priority"], number> = {
        High: 1,
        Medium: 2,
        Low: 3,
      };
      return order[a.priority] - order[b.priority];
    });

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="fade-up">
        <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Dashboard
        </div>

        <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Projects Overview
            </h1>

            <div className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              Avg completion:{" "}
              <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                {avg}%
              </span>
            </div>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="rounded-xl px-4 py-2 btn-primary text-sm font-medium"
          >
            + Create Project
          </button>
        </div>

        {/* Search + Sort */}
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full sm:w-64 rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm outline-none"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "date" | "priority")}
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm"
          >
            <option value="date">Sort by Due Date</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div
        className="mt-6 grid gap-4 md:grid-cols-4 fade-up"
        style={{ animationDelay: "60ms" }}
      >
        <StatCard title="Total Projects" value={String(total)} hint="All projects" />
        <StatCard title="In Progress" value={String(inProgress)} hint="Currently running" />
        <StatCard title="Due Soon" value={String(soon)} hint="Next 7 days" />
        <StatCard title="Completed" value={String(completed)} hint="Finished" />
      </div>

      {/* Chart */}
      <div
        className="mt-4 p-5 rounded-2xl glass fade-up"
        style={{ animationDelay: "120ms" }}
      >
        <div className="flex items-center justify-between">
          <div className="font-semibold">Status Breakdown</div>
          <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Planned / In Progress / Completed
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {bars.map((b) => (
            <div
              key={b.label}
              className="rounded-xl border p-4"
              style={{
                borderColor: "var(--border-soft)",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <div className="flex justify-between text-sm">
                <span className="font-medium">{b.label}</span>
                <span style={{ color: "var(--text-secondary)" }}>{b.value}</span>
              </div>

              <div className="mt-3 h-2 rounded-full overflow-hidden bg-white/10">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.round((b.value / max) * 100)}%`,
                    background: "rgba(255,255,255,0.85)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {visibleProjects.length === 0 ? (
          <div className="text-sm text-zinc-400">No projects found.</div>
        ) : (
          visibleProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))
        )}
      </div>

      {/* Create Project Modal */}
      <Modal open={open} title="Create Project" onClose={() => setOpen(false)}>
        <ProjectForm
          submitLabel="Create Project"
          onCancel={() => setOpen(false)}
          onSubmit={(project) => {
            dispatch({ type: "UPSERT_PROJECT", payload: project });
            setOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}

/* -------------------------
   Stat Card
-------------------------- */

function StatCard({
  title,
  value,
  hint,
}: {
  title: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl p-5 glass">
      <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
        {title}
      </div>
      <div className="mt-2 text-3xl font-semibold">{value}</div>
      <div className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
        {hint}
      </div>
    </div>
  );
}
