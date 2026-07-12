# Vela Knowledge Base

## 1. Project Vision
Vela is a minimalist, paper-like weekly planner and to-do app. It focuses on simplicity, offering a clear 7-day weekly layout where users can quickly add tasks to specific days, drag and drop them to reschedule, and maintain a clutter-free productivity workflow. 
**Crucial Principle:** Extreme minimalism. No time blocks, no complex priority tags.

## 2. Current App State (As of Phase 3)
The application has been built from scratch and currently features:
*   **Weekly Grid:** A responsive 7-column layout (Monday-Sunday) dynamically generated based on the current date.
*   **Task Management:** Users can add tasks to any day. Checking a task crosses it out and automatically sorts it to the bottom of that day's list.
*   **Automatic Rollover:** Any uncompleted tasks from past days (e.g., yesterday) are automatically moved to the current day upon opening the application, preventing them from being forgotten.
*   **Task Details:** Clicking a task opens a `TaskModal` overlay to edit the title and add extended details. The modal auto-saves on blur/close.
*   **Drag & Drop:** Fully implemented using `@dnd-kit`. Tasks can be reordered within a day or dragged to a completely different day.
*   **Someday Section:** A full-width section beneath the grid. Tasks here have their `date` property set to the string literal `"someday"`. They can be dragged in and out of the active week.
*   **Persistence:** All data is saved seamlessly to `localStorage`.

## 3. Tech Stack & Architecture
*   **Framework:** React 18+ bootstrapped with Vite.
*   **Styling:** Vanilla CSS with custom CSS variables (`--bg-color`, `--text-primary`, `--accent-color`). No utility classes (like Tailwind) are used.
*   **Drag & Drop Library:** `@dnd-kit/core`, `@dnd-kit/sortable`, and `@dnd-kit/utilities`.
*   **Rich Text Editor:** `@tiptap/react` and `@tiptap/starter-kit` for headless, customizable text formatting in the Task Modal.
*   **State Management:** React `useState` and `useEffect` tied to `localStorage` in `App.jsx`.

## 4. BMAD Agent Guidelines
All AI agents working on this project MUST consult this file before making architectural or design decisions.
*   **Design Rule:** Preserve the paper aesthetic. Use off-white backgrounds (`#FAFAFA`) and soft black text (`#222222`).
*   **Code Rule:** Keep components small. If `App.jsx` grows too large, extract logic into custom hooks (e.g., `useTasks`).
