# Project Management System – Frontend Assignment

This is a frontend-only Project Management System built using React and TypeScript.  
The application focuses on clean UI/UX, reusable components, and structured state management.

The system allows users to create projects, manage tasks, assign users, and set reminders through an intuitive dashboard and detail views.

---

## Objective

Design and develop a Project Management System UI that allows users to:
- View overall project statistics on a dashboard
- Create and manage projects
- Track task completion
- Manage assignees and reminders

The primary focus is on UI quality, component structure, and state management.

---

## Features

### Dashboard
- Displays all projects using card-based layout
- Each project card shows:
  - Project name (clickable)
  - Completion percentage with progress bar
  - Total number of tasks
  - Due date
  - Assignees (initials / avatar group)
  - Project status
  - Priority
- Color-coded status and priority
- Responsive layout with hover effects

---

### Create & Edit Project
- Project creation handled via modal form
- Same form reused for editing projects

Form fields:
- Project name
- Description
- Start date
- End date (due date)
- Assignees (multi-select)
- Project manager (single select)
- Status (Planned / In Progress / Completed)
- Priority (Low / Medium / High)

Validation:
- Project name is required
- End date must be after start date
- At least one assignee is required

---

### Reminder Management
- Multiple reminders per project
- Each reminder contains:
  - Reminder date
  - Description
- Reminders can be added or removed before saving
- Displayed in project details page
- Sorted by upcoming date
- Upcoming reminders are highlighted

---

### Project Details Page
Project summary:
- Project name and description
- Status and priority
- Start and end dates
- Assignees list

Tasks section:
- List of tasks
- Task status (Todo / In Progress / Done)
- Automatic completion percentage update

Reminders section:
- List of reminders
- Upcoming reminders visually highlighted

---

### Task Management
- Tasks belong to a project
- Each task includes:
  - Task name
  - Description
  - Assigned user
  - Status
- Task completion directly affects project completion percentage

---

## State Management
- Centralized state using React Context and Reducer
- Supported actions:
  - Initialize projects
  - Create or update project
  - Add task to project
- Fully typed using TypeScript interfaces

---

## UI / UX
- Clean and modern interface
- Consistent spacing and typography
- Reusable UI components
- Proper empty states for:
  - No projects
  - No tasks
  - No reminders
- Responsive across screen sizes

---

## Tech Stack
- React
- TypeScript
- Tailwind CSS
- React Router
- Vite

---

## How to Run the Project

Install dependencies:
```bash
npm install
