import type { Project, Task, Reminder } from "../types";

export type Action =
  | { type: "INIT"; payload: Project[] }
  | { type: "UPSERT_PROJECT"; payload: Project }
  | { type: "ADD_TASK"; payload: { projectId: string; task: Task } }
  | { type: "ADD_REMINDER"; payload: { projectId: string; reminder: Reminder } }
  | { type: "REMOVE_REMINDER"; payload: { projectId: string; reminderId: string } };

export type Dispatch = (action: Action) => void;
