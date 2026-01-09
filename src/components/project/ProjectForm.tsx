import { useMemo, useState } from "react";
import type { Project, Id } from "../../types";
import { uid } from "../../utils/id";
import { hasErrors, validateProject, type ProjectDraft } from "../../utils/validate";

const USERS: { id: Id; name: string; initials: string }[] = [
  { id: "u1", name: "Aiswarya Binu", initials: "AB" },
  { id: "u2", name: "Roshan K", initials: "RK" },
  { id: "u3", name: "Shamnas N", initials: "SN" },
  { id: "u4", name: "Amal M", initials: "AM" },
  { id: "u5", name: "Francis A", initials: "FA" },
];

function clsError(has: boolean) {
  return has ? "border-red-500/60 focus:border-red-400" : "border-white/10 focus:border-white/20";
}

export default function ProjectForm({
  initial,
  onCancel,
  onSubmit,
  submitLabel,
}: {
  initial?: Project;
  onCancel: () => void;
  onSubmit: (project: Project) => void;
  submitLabel: string;
}) {
  const [draft, setDraft] = useState<ProjectDraft>(() => ({
    name: initial?.name ?? "",
    description: initial?.description ?? "",
    startDate: initial?.startDate ?? "2026-01-01",
    endDate: initial?.endDate ?? "2026-01-15",
    assigneeIds: initial?.assigneeIds ?? ["u1"],
    managerId: initial?.managerId ?? "u1",
    status: initial?.status ?? "Planned",
    priority: initial?.priority ?? "Medium",
    reminders:
      initial?.reminders?.map((r) => ({ ...r })) ?? [
        { id: uid("r"), date: "2026-01-10", description: "Kickoff reminder" },
      ],
  }));

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const errors = useMemo(() => validateProject(draft), [draft]);

  function set<K extends keyof ProjectDraft>(key: K, val: ProjectDraft[K]) {
    setDraft((p) => ({ ...p, [key]: val }));
  }

  function toggleAssignee(id: Id) {
    setDraft((p) => {
      const exists = p.assigneeIds.includes(id);
      const next = exists ? p.assigneeIds.filter((x) => x !== id) : [...p.assigneeIds, id];

      // manager must always stay selected
      const withManager = next.includes(p.managerId) ? next : [...next, p.managerId];

      return { ...p, assigneeIds: withManager };
    });
  }

  function changeManager(id: Id) {
    setDraft((p) => ({
      ...p,
      managerId: id,
      assigneeIds: p.assigneeIds.includes(id) ? p.assigneeIds : [...p.assigneeIds, id],
    }));
  }

  function addReminder() {
    setDraft((p) => ({
      ...p,
      reminders: [...p.reminders, { id: uid("r"), date: p.endDate, description: "" }],
    }));
  }

  function removeReminder(id: string) {
    setDraft((p) => ({ ...p, reminders: p.reminders.filter((r) => r.id !== id) }));
  }

  function updateReminder(id: string, key: "date" | "description", value: string) {
    setDraft((p) => ({
      ...p,
      reminders: p.reminders.map((r) => (r.id === id ? { ...r, [key]: value } : r)),
    }));
  }

  function handleSubmit() {
    setTouched({
      name: true,
      endDate: true,
      assigneeIds: true,
      managerId: true,
    });

    if (hasErrors(errors)) return;

    const now = Date.now();
    const remindersSorted = [...draft.reminders].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const project: Project = initial
      ? {
          ...initial,
          name: draft.name.trim(),
          description: draft.description.trim(),
          startDate: draft.startDate,
          endDate: draft.endDate,
          assigneeIds: draft.assigneeIds,
          managerId: draft.managerId,
          status: draft.status,
          priority: draft.priority,
          reminders: remindersSorted,
          updatedAt: now,
        }
      : {
          id: uid("p"),
          name: draft.name.trim(),
          description: draft.description.trim(),
          startDate: draft.startDate,
          endDate: draft.endDate,
          assigneeIds: draft.assigneeIds,
          managerId: draft.managerId,
          status: draft.status,
          priority: draft.priority,
          reminders: remindersSorted,
          tasks: [],
          createdAt: now,
          updatedAt: now,
        };

    onSubmit(project);
  }

  return (
    <div className="space-y-5">
      {/* Row 1: Name + Status */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Project Name *
          </label>
          <input
            value={draft.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            className={`mt-2 w-full rounded-xl bg-white/5 border px-3 py-2 outline-none text-base sm:text-sm ${clsError(
              !!(touched.name && errors.name)
            )}`}
          />
          {touched.name && errors.name && (
            <div className="mt-1 text-xs text-red-300">{errors.name}</div>
          )}
        </div>

        <div>
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Project Status
          </label>
          <select
            value={draft.status}
            onChange={(e) => set("status", e.target.value as Project["status"])}
            className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none text-base sm:text-sm"
          >
            <option>Planned</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Description
        </label>
        <textarea
          value={draft.description}
          onChange={(e) => set("description", e.target.value)}
          rows={3}
          className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none text-base sm:text-sm"
        />
      </div>

      {/* Dates + Priority */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Start Date
          </label>
          <input
            type="date"
            value={draft.startDate}
            onChange={(e) => set("startDate", e.target.value)}
            className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none text-base sm:text-sm"
          />
        </div>

        <div>
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
            End Date (Due Date) *
          </label>
          <input
            type="date"
            value={draft.endDate}
            onChange={(e) => set("endDate", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, endDate: true }))}
            className={`mt-2 w-full rounded-xl bg-white/5 border px-3 py-2 outline-none text-base sm:text-sm ${clsError(
              !!(touched.endDate && errors.endDate)
            )}`}
          />
          {touched.endDate && errors.endDate && (
            <div className="mt-1 text-xs text-red-300">{errors.endDate}</div>
          )}
        </div>

        <div>
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Priority
          </label>
          <select
            value={draft.priority}
            onChange={(e) => set("priority", e.target.value as Project["priority"])}
            className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none text-base sm:text-sm"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
      </div>

      {/* Project Manager */}
      <div>
        <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Project Manager *
        </label>
        <select
          value={draft.managerId}
          onChange={(e) => changeManager(e.target.value as Id)}
          onBlur={() => setTouched((t) => ({ ...t, managerId: true }))}
          className={`mt-2 w-full rounded-xl bg-white/5 border px-3 py-2 outline-none text-base sm:text-sm ${clsError(
            !!(touched.managerId && errors.managerId)
          )}`}
        >
          {USERS.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name} ({u.initials})
            </option>
          ))}
        </select>
        {touched.managerId && errors.managerId && (
          <div className="mt-1 text-xs text-red-300">{errors.managerId}</div>
        )}
      </div>

      {/* Assignees */}
      <div>
        <div className="flex items-center justify-between">
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Assignees * (select multiple)
          </label>
          <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Selected: {draft.assigneeIds.length}
          </div>
        </div>

        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {USERS.map((u) => {
            const active = draft.assigneeIds.includes(u.id);
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => toggleAssignee(u.id)}
                className={`rounded-xl border px-3 py-2 text-left hover:bg-white/5 transition ${
                  active ? "bg-white/5" : ""
                }`}
                style={{
                  borderColor: active ? "var(--border-strong)" : "var(--border-soft)",
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">{u.name}</div>
                  <div
                    className="text-xs rounded-full px-2 py-1"
                    style={{
                      background: active ? "var(--accent-soft)" : "rgba(255,255,255,0.06)",
                      color: active ? "var(--accent)" : "var(--text-secondary)",
                    }}
                  >
                    {u.initials}
                  </div>
                </div>

                {u.id === draft.managerId && (
                  <div className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                    Manager
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {touched.assigneeIds && errors.assigneeIds && (
          <div className="mt-1 text-xs text-red-300">{errors.assigneeIds}</div>
        )}
      </div>

      {/* Reminders */}
      <div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="font-semibold">Reminders</div>
            <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Add multiple reminders (sorted by upcoming date)
            </div>
          </div>

          <button
            type="button"
            onClick={addReminder}
            className="rounded-xl px-3 py-2 text-sm border hover:bg-white/5"
            style={{ borderColor: "var(--border-soft)" }}
          >
            + Add Reminder
          </button>
        </div>

        <div className="mt-3 space-y-2">
          {draft.reminders.map((r) => (
            <div
              key={r.id}
              className="rounded-xl border p-3 grid gap-2 grid-cols-1 sm:grid-cols-[180px_1fr_auto]"
              style={{
                borderColor: "var(--border-soft)",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <input
                type="date"
                value={r.date}
                onChange={(e) => updateReminder(r.id, "date", e.target.value)}
                className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 outline-none text-base sm:text-sm"
              />
              <input
                value={r.description}
                onChange={(e) => updateReminder(r.id, "description", e.target.value)}
                placeholder="Reminder description"
                className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 outline-none text-base sm:text-sm"
              />
              <button
                type="button"
                onClick={() => removeReminder(r.id)}
                className="rounded-lg px-3 py-2 text-sm hover:bg-white/5 w-full sm:w-auto"
                style={{ color: "var(--text-secondary)" }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl px-4 py-2 border hover:bg-white/5 w-full sm:w-auto"
          style={{ borderColor: "var(--border-soft)" }}
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          className="rounded-xl px-4 py-2 btn-primary w-full sm:w-auto"
        >
          {submitLabel}
        </button>
      </div>
    </div>
  );
}
