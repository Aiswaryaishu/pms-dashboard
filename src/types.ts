export type Id = string;

export type TaskStatus = "Todo" | "In Progress" | "Done";

export interface Task {
  id: Id;
  name: string;
  description: string;
  assignedUserId: Id;
  status: TaskStatus;
}

export type ProjectStatus =
  | "Planned"
  | "In Progress"
  | "Completed"
  | "On Hold";

export type Priority = "Low" | "Medium" | "High";

export interface Reminder {
  id: Id;
  date: string;
  description: string;
}

export interface Project {
  id: Id;
  name: string;
  description: string;
  startDate: string;
  endDate: string;

  assigneeIds: Id[];
  managerId: Id;

  status: ProjectStatus;
  priority: Priority;

  tasks: Task[];
  reminders: Reminder[];

  createdAt: number;
  updatedAt: number;
}
