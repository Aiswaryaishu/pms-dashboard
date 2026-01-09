import { useMemo, useState } from "react";
import type { Id, Task } from "../../types";
import { uid } from "../../utils/id";

const USERS: { id: Id; name: string; initials: string }[] = [
  { id: "u1", name: "Aiswarya Binu", initials: "AB" },
  { id: "u2", name: "Roshan K", initials: "RK" },
  { id: "u3", name: "Shamnas N", initials: "SN" },
  { id: "u4", name: "Amal M", initials: "AM" },
  { id: "u5", name: "Francis A", initials: "FA" },
];

type Draft = {
  name: string;
  description: string;
  assignedUserId: Id;
  status: Task["status"];
};

function hasErrors(errors: Record<string, string | null>) {
  return Object.values(errors).some(Boolean);
}

export default function TaskForm({
  defaultAssigneeId,
  onCancel,
  onSubmit,
}: {
  defaultAssigneeId: Id;
  onCancel: () => void;
  onSubmit: (task: Task) => void;
}) {
  const [draft, setDraft] = useState<Draft>({
    name: "",
    description: "",
    assignedUserId: defaultAssigneeId,
    status: "Todo",
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = useMemo(() => {
    const e: Record<string, string | null> = {
      name: null,
    };
    if (!draft.name.trim()) e.name = "Task name is required";
    return e;
  }, [draft.name]);

  function set<K extends keyof Draft>(key: K, val: Draft[K]) {
    setDraft((p) => ({ ...p, [key]: val }));
  }

  function submit() {
    setTouched({ name: true });
    if (hasErrors(errors)) return;

    const task: Task = {
      id: uid("t"),
      name: draft.name.trim(),
      description: draft.description.trim(),
      assignedUserId: draft.assignedUserId,
      status: draft.status,
    };

    onSubmit(task);
  }

  return (
    <div className="space-y-5">
      {/* Task Name */}
      <div>
        <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Task Name *
        </label>
        <input
          value={draft.name}
          onChange={(e) => set("name", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
          className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
        />
        {touched.name && errors.name && (
          <div className="mt-1 text-xs text-red-300">{errors.name}</div>
        )}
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
          className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
        />
      </div>

      {/* Assigned + Status */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Assigned To
          </label>
          <select
            value={draft.assignedUserId}
            onChange={(e) => set("assignedUserId", e.target.value as Id)}
            className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
          >
            {USERS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.initials})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Status
          </label>
          <select
            value={draft.status}
            onChange={(e) => set("status", e.target.value as Task["status"])}
            className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
          >
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl px-4 py-2 border hover:bg-white/5"
          style={{ borderColor: "var(--border-soft)" }}
        >
          Cancel
        </button>

        <button type="button" onClick={submit} className="rounded-xl px-4 py-2 btn-primary">
          Add Task
        </button>
      </div>
    </div>
  );
}
