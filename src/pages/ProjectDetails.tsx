import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Project, Id } from "../types";
import { useAppDispatch, useAppState } from "../app/store";
import Badge from "../components/Badge";
import AvatarGroup from "../components/AvatarGroup";
import { completionPercent } from "../utils/progress";
import Modal from "../components/ui/Modal";
import ProjectForm from "../components/project/ProjectForm";
import TaskForm from "../components/task/TaskForm";
import ReminderForm from "../components/reminder/ReminderForm";

/* ---------------- helpers ---------------- */

function sortByUpcoming(a: string, b: string) {
  return new Date(a).getTime() - new Date(b).getTime();
}

function isUpcoming(dateISO: string) {
  const today = new Date();
  const d = new Date(dateISO + "T00:00:00");
  const days = Math.ceil((d.getTime() - today.getTime()) / 86400000);
  return days >= 0 && days <= 7;
}

/**
 * IDs -> initials mapping (keep consistent across app)
 * Keep same as ProjectForm / TaskForm users list.
 */
const USERS: { id: Id; initials: string }[] = [
  { id: "u1", initials: "AB" },
  { id: "u2", initials: "RK" },
  { id: "u3", initials: "SN" },
  { id: "u4", initials: "AM" },
  { id: "u5", initials: "FA" },
];

function initialsFromIds(ids: Id[]) {
  const map = new Map(USERS.map((u) => [u.id, u.initials]));
  return ids.map((id) => map.get(id) ?? id.slice(0, 2).toUpperCase());
}

/* ---------------- component ---------------- */

export default function ProjectDetails() {
  const { id } = useParams();
  const { projects } = useAppState();
  const dispatch = useAppDispatch();

  const [editOpen, setEditOpen] = useState(false);
  const [taskOpen, setTaskOpen] = useState(false);
  const [reminderOpen, setReminderOpen] = useState(false);

  const project = useMemo(
    () => projects.find((p: Project) => p.id === id),
    [projects, id]
  );

  if (!project) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Link to="/" className="underline text-sm">
          ← Back
        </Link>

        <div
          className="mt-6 rounded-2xl p-6 glass"
          style={{ border: "1px solid var(--border-soft)" }}
        >
          <h1 className="text-xl font-semibold">Project not found</h1>
          <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
            This project id doesn’t exist.
          </p>
        </div>
      </div>
    );
  }

  const assigneesList = initialsFromIds(project.assigneeIds ?? []);
  const completion = completionPercent(project.tasks);

  // Sort reminders for display (even if reducer already sorts)
  const remindersSorted = [...(project.reminders ?? [])].sort((a, b) =>
    sortByUpcoming(a.date, b.date)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <Link
        to="/"
        className="text-sm underline"
        style={{ color: "var(--text-secondary)" }}
      >
        ← Back to Dashboard
      </Link>

      {/* SUMMARY */}
      <div
        className="mt-4 rounded-2xl p-6 fade-up glass"
        style={{ border: "1px solid var(--border-soft)" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight">
              {project.name}
            </h1>
            <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="status" value={project.status} />
              <Badge variant="priority" value={project.priority} />
            </div>
          </div>

          <div className="sm:text-right flex flex-col gap-3">
            <div>
              <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
                Due Date
              </div>
              <div className="text-lg font-semibold">{project.endDate}</div>
            </div>

            <div className="sm:self-end">
              <AvatarGroup assignees={assigneesList} />
            </div>

            <button
              onClick={() => setEditOpen(true)}
              className="rounded-xl px-4 py-2 border hover:bg-white/5 text-sm"
              style={{ borderColor: "var(--border-soft)" }}
            >
              Edit Project
            </button>
          </div>
        </div>

        {/* COMPLETION */}
        <div className="mt-5">
          <div
            className="flex items-center justify-between text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            <span>Completion</span>
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>
              {completion}%
            </span>
          </div>

          <div
            className="mt-2 h-2 w-full rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full progress-animate"
              style={{
                width: `${completion}%`,
                background: "var(--success)",
              }}
            />
          </div>
        </div>

        {/* QUICK META */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Meta label="Total Tasks" value={String(project.tasks.length)} />
          <Meta label="Assignees" value={String(project.assigneeIds?.length ?? 0)} />
          <Meta label="Reminders" value={String(project.reminders?.length ?? 0)} />
        </div>
      </div>

      {/* TASKS */}
      <div
        className="mt-6 rounded-2xl p-6 fade-up glass"
        style={{ animationDelay: "80ms", border: "1px solid var(--border-soft)" }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Tasks</h2>

          <button
            onClick={() => setTaskOpen(true)}
            className="rounded-xl px-4 py-2 text-sm btn-primary"
          >
            + Add Task
          </button>
        </div>

        {project.tasks.length === 0 ? (
          <div
            className="mt-4 rounded-xl border border-dashed p-6 text-sm"
            style={{ borderColor: "var(--border-soft)", color: "var(--text-secondary)" }}
          >
            No tasks yet. Add your first task.
          </div>
        ) : (
          <div className="mt-4 grid gap-3">
            {project.tasks.map((t) => (
              <div
                key={t.id}
                className="rounded-xl border p-4 hover-lift"
                style={{
                  borderColor: "var(--border-soft)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium">{t.name}</div>
                  <span
                    className="text-xs rounded-full px-2 py-1"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {t.status}
                  </span>
                </div>

                {t.description ? (
                  <div className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                    {t.description}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* REMINDERS */}
      <div
        className="mt-6 rounded-2xl p-6 fade-up glass"
        style={{ animationDelay: "120ms", border: "1px solid var(--border-soft)" }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Reminders</h2>

          <button
            onClick={() => setReminderOpen(true)}
            className="rounded-xl border px-4 py-2 text-sm hover:bg-white/5"
            style={{ borderColor: "var(--border-soft)" }}
          >
            + Add Reminder
          </button>
        </div>

        {remindersSorted.length === 0 ? (
          <div
            className="mt-4 rounded-xl border border-dashed p-6 text-sm"
            style={{ borderColor: "var(--border-soft)", color: "var(--text-secondary)" }}
          >
            No reminders added.
          </div>
        ) : (
          <div className="mt-4 grid gap-3">
            {remindersSorted.map((r) => {
              const upcoming = isUpcoming(r.date);
              return (
                <div
                  key={r.id}
                  className="rounded-xl border p-4"
                  style={{
                    borderColor: upcoming ? "rgba(34,197,94,0.35)" : "var(--border-soft)",
                    background: upcoming ? "rgba(34,197,94,0.08)" : "rgba(255,255,255,0.02)",
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-medium">{r.description}</div>

                    <div className="flex items-center gap-3">
                      <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
                        {r.date}
                      </div>

                      <button
                        onClick={() =>
                          dispatch({
                            type: "REMOVE_REMINDER",
                            payload: { projectId: project.id, reminderId: r.id },
                          })
                        }
                        className="text-xs px-3 py-1 rounded-lg hover:bg-white/10"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {upcoming && (
                    <div className="mt-2 text-xs font-medium" style={{ color: "var(--success)" }}>
                      Upcoming (next 7 days)
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* EDIT PROJECT MODAL */}
      <Modal open={editOpen} title="Edit Project" onClose={() => setEditOpen(false)}>
        <ProjectForm
          initial={project}
          submitLabel="Save Changes"
          onCancel={() => setEditOpen(false)}
          onSubmit={(updated) => {
            dispatch({ type: "UPSERT_PROJECT", payload: updated });
            setEditOpen(false);
          }}
        />
      </Modal>

      {/* ADD TASK MODAL */}
      <Modal open={taskOpen} title="Add Task" onClose={() => setTaskOpen(false)}>
        <TaskForm
          defaultAssigneeId={project.managerId}
          onCancel={() => setTaskOpen(false)}
          onSubmit={(task) => {
            dispatch({
              type: "ADD_TASK",
              payload: { projectId: project.id, task },
            });
            setTaskOpen(false);
          }}
        />
      </Modal>

      {/* ADD REMINDER MODAL */}
    <Modal
  open={reminderOpen}
  title="Add Reminder"
  onClose={() => setReminderOpen(false)}
>
  <ReminderForm
    defaultDate={project.endDate}
    onCancel={() => setReminderOpen(false)}
    onSubmit={(rem) => {
      const next = {
        ...project,
        reminders: [...project.reminders, rem].sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        ),
        updatedAt: Date.now(),
      };

      dispatch({ type: "UPSERT_PROJECT", payload: next });
      setReminderOpen(false);
    }}
  />
</Modal>

    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="rounded-xl p-4"
      style={{
        border: "1px solid var(--border-soft)",
        background: "rgba(255,255,255,0.02)",
      }}
    >
      <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}
