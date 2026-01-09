import type { Project } from "../types";
import type { Action } from "./actions";

export interface AppState {
  projects: Project[];
}

export const initialState: AppState = {
  projects: [],
};

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "INIT":
      return { ...state, projects: action.payload };

    case "UPSERT_PROJECT": {
      const exists = state.projects.some((p) => p.id === action.payload.id);
      return {
        ...state,
        projects: exists
          ? state.projects.map((p) =>
              p.id === action.payload.id ? action.payload : p
            )
          : [...state.projects, action.payload],
      };
    }

    case "ADD_TASK": {
      const { projectId, task } = action.payload;
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === projectId
            ? { ...p, tasks: [...p.tasks, task], updatedAt: Date.now() }
            : p
        ),
      };
    }
    case "ADD_REMINDER": {
  const { projectId, reminder } = action.payload;

  return {
    ...state,
    projects: state.projects.map((p) =>
      p.id === projectId
        ? {
            ...p,
            reminders: [...p.reminders, reminder].sort(
              (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
            ),
            updatedAt: Date.now(),
          }
        : p
    ),
  };
}

case "REMOVE_REMINDER": {
  const { projectId, reminderId } = action.payload;

  return {
    ...state,
    projects: state.projects.map((p) =>
      p.id === projectId
        ? {
            ...p,
            reminders: p.reminders.filter((r) => r.id !== reminderId),
            updatedAt: Date.now(),
          }
        : p
    ),
  };
}


    default:
      return state;
  }
}
