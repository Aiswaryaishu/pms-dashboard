import type { Project } from "../types";

const now = Date.now();

export const projects: Project[] = [
  {
    id: "p1",
    name: "PMS Dashboard UI",
    description: "Build a modern dashboard + project workflow screens",
    startDate: "2026-01-01",
    endDate: "2026-01-20",
    assigneeIds: ["u1", "u2", "u3", "u4"],
    managerId: "u1",
    status: "In Progress",
    priority: "High",
    reminders: [
      { id: "r1", date: "2026-01-10", description: "Design review meeting" },
      { id: "r2", date: "2026-01-15", description: "Mid-sprint check-in" },
    ],
    tasks: [
      {
        id: "t1",
        name: "Wireframe core pages",
        description: "Dashboard, Project Details, Create/Edit modals",
        assignedUserId: "u1",
        status: "Done",
      },
      {
        id: "t2",
        name: "Build reusable UI components",
        description: "Badges, cards, avatar group, modal, empty states",
        assignedUserId: "u2",
        status: "In Progress",
      },
      {
        id: "t3",
        name: "Reminder management UX",
        description: "Add/remove reminders dynamically and sort by upcoming",
        assignedUserId: "u3",
        status: "Todo",
      },
    ],
    createdAt: now - 1000 * 60 * 60 * 24 * 5,
    updatedAt: now - 1000 * 60 * 60 * 2,
  },

  {
    id: "p2",
    name: "Marketing Website Revamp",
    description: "Refresh landing + improve conversion with better layout",
    startDate: "2026-01-03",
    endDate: "2026-01-28",
    assigneeIds: ["u2", "u5"],
    managerId: "u2",
    status: "Planned",
    priority: "Medium",
    reminders: [
      { id: "r3", date: "2026-01-08", description: "Collect reference websites" },
    ],
    tasks: [
      {
        id: "t4",
        name: "Gather requirements",
        description: "Clarify sections, target users, CTAs, and assets",
        assignedUserId: "u5",
        status: "Todo",
      },
    ],
    createdAt: now - 1000 * 60 * 60 * 24 * 2,
    updatedAt: now - 1000 * 60 * 60 * 24 * 2,
  },

  {
    id: "p3",
    name: "Internal Admin Panel",
    description: "Build secure admin panel screens with role-based access",
    startDate: "2026-01-02",
    endDate: "2026-01-12",
    assigneeIds: ["u3", "u4"],
    managerId: "u3",
    status: "On Hold",
    priority: "Low",
    reminders: [],
    tasks: [],
    createdAt: now - 1000 * 60 * 60 * 24 * 8,
    updatedAt: now - 1000 * 60 * 60 * 24 * 1,
  },

  {
    id: "p4",
    name: "Bugfix Sprint",
    description: "Stabilize release with priority bug fixes",
    startDate: "2026-01-01",
    endDate: "2026-01-07",
    assigneeIds: ["u1", "u2", "u3"],
    managerId: "u1",
    status: "Completed",
    priority: "High",
    reminders: [
      { id: "r4", date: "2026-01-05", description: "Final regression testing" },
    ],
    tasks: [
      {
        id: "t5",
        name: "Fix layout issues",
        description: "Handle responsive overflow in dashboard cards",
        assignedUserId: "u2",
        status: "Done",
      },
      {
        id: "t6",
        name: "Fix routing edge cases",
        description: "Handle missing project id gracefully",
        assignedUserId: "u1",
        status: "Done",
      },
    ],
    createdAt: now - 1000 * 60 * 60 * 24 * 10,
    updatedAt: now - 1000 * 60 * 60 * 24 * 3,
  },
];
