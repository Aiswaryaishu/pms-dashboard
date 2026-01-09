import type { Project, Id } from "../types";

export type ProjectDraft = {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  assigneeIds: Id[];
  managerId: Id;
  status: Project["status"];
  priority: Project["priority"];
  reminders: { id: string; date: string; description: string }[];
};

export type FieldErrors = Partial<Record<keyof ProjectDraft, string>>;

export function validateProject(d: ProjectDraft): FieldErrors {
  const e: FieldErrors = {};

  if (!d.name.trim()) e.name = "Project name is required.";

  if (d.startDate && d.endDate) {
    const s = new Date(d.startDate + "T00:00:00").getTime();
    const en = new Date(d.endDate + "T00:00:00").getTime();
    if (en <= s) e.endDate = "End date must be after start date.";
  }

  if (!d.assigneeIds || d.assigneeIds.length === 0) {
    e.assigneeIds = "Select at least one assignee.";
  }

  if (!d.managerId) {
    e.managerId = "Select a project manager.";
  }

  return e;
}

export function hasErrors(errors: FieldErrors) {
  return Object.keys(errors).length > 0;
}
