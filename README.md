# Project Management System – Frontend Assignment

This is a frontend-only Project Management System built with React, TypeScript, and Tailwind CSS.  
It focuses on clean UI/UX, reusable components, and structured state management.

The system allows users to create projects, manage tasks, assign users, and set reminders through a dashboard and project detail views.

## Objective

Build a Project Management System UI that allows users to:
- View overall project statistics on a dashboard
- Create and manage projects
- Track task completion
- Manage assignees and reminders

The primary focus is UI quality, component structure, and state management.

## Features

### Dashboard
- Displays projects in a card-based layout
- Each project card shows:
  - Project name (clickable, navigates to Project Details)
  - Completion percentage with progress bar
  - Total tasks
  - Due date
  - Assignees (avatar/initial group, 3 + +N behavior)
  - Status (Planned / In Progress / Completed / On Hold)
  - Priority (Low / Medium / High)
- Color-coded status and priority
- Hover effects and responsive layout

### Create and Edit Project
- Project creation is handled through a modal form
- The same form is reused for editing projects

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

### Reminder Management
- Multiple reminders per project
- Each reminder includes:
  - Reminder date
  - Description
- Reminders can be added/removed before saving
- Reminders are displayed in Project Details
- Sorted by upcoming date
- Upcoming reminders are highlighted

### Project Details
Project summary includes:
- Project name and description
- Status and priority
- Start and end dates
- Assignees

Tasks section includes:
- List of tasks
- Task status (Todo / In Progress / Done)
- Completion percentage updates automatically

Reminders section includes:
- List of reminders
- Upcoming reminders highlighted

### State Management
- Centralized state with React Context + Reducer
- Typed actions include:
  - Initialize projects
  - Create/update project
  - Add task to project

### UI/UX
- Modern, consistent design system
- Reusable UI components
- Empty states for no projects, no tasks, and no reminders
- Responsive across devices

## Tech Stack
- React
- TypeScript
- Tailwind CSS
- React Router
- Vite

## Getting Started

Install dependencies:
```bash
npm install
