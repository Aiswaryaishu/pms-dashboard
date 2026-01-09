import { useMemo, useState } from "react";
import type { Reminder } from "../../types";
import { uid } from "../../utils/id";

type Draft = {
  date: string;
  description: string;
};

function hasErrors(errors: Record<string, string | null>) {
  return Object.values(errors).some(Boolean);
}

export default function ReminderForm({
  defaultDate,
  onCancel,
  onSubmit,
}: {
  defaultDate: string;
  onCancel: () => void;
  onSubmit: (reminder: Reminder) => void;
}) {
  const [draft, setDraft] = useState<Draft>({
    date: defaultDate,
    description: "",
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = useMemo(() => {
    const e: Record<string, string | null> = {
      date: null,
      description: null,
    };

    if (!draft.date) e.date = "Reminder date is required";
    if (!draft.description.trim()) e.description = "Description is required";

    return e;
  }, [draft.date, draft.description]);

  function submit() {
    setTouched({ date: true, description: true });
    if (hasErrors(errors)) return;

    const reminder: Reminder = {
      id: uid("r"),
      date: draft.date,
      description: draft.description.trim(),
    };

    onSubmit(reminder);
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Reminder Date *
        </label>
        <input
          type="date"
          value={draft.date}
          onChange={(e) => setDraft((p) => ({ ...p, date: e.target.value }))}
          onBlur={() => setTouched((t) => ({ ...t, date: true }))}
          className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
        />
        {touched.date && errors.date && (
          <div className="mt-1 text-xs text-red-300">{errors.date}</div>
        )}
      </div>

      <div>
        <label className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Description *
        </label>
        <input
          value={draft.description}
          onChange={(e) =>
            setDraft((p) => ({ ...p, description: e.target.value }))
          }
          onBlur={() => setTouched((t) => ({ ...t, description: true }))}
          placeholder="eg: Client demo reminder"
          className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
        />
        {touched.description && errors.description && (
          <div className="mt-1 text-xs text-red-300">{errors.description}</div>
        )}
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl px-4 py-2 border hover:bg-white/5"
          style={{ borderColor: "var(--border-soft)" }}
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={submit}
          className="rounded-xl px-4 py-2 btn-primary"
        >
          Add Reminder
        </button>
      </div>
    </div>
  );
}
