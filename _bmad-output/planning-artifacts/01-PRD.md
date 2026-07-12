# Product Requirements Document (PRD): Vela Planner

## 1. Introduction
Vela is a web-based weekly planner application designed to provide a frictionless, paper-like experience for managing tasks. It avoids complex scheduling in favor of a straightforward 7-day view.

## 2. Target Audience
Individuals who find traditional to-do list apps overwhelming and prefer a simple, visual, week-at-a-glance layout.

## 3. Core Features
*   **Weekly View:** A main layout displaying a 6-column grid where Monday through Friday take up the first 5 columns, and Saturday/Sunday are stacked vertically in the 6th column to maximize horizontal reading space.
*   **Task Management:** Users can add tasks to any day. There are no persistent checkboxes. When hovering over a task, a subtle "complete" button appears. Clicking it crosses the task out.
    *   **Auto-Sorting:** When a task is marked as completed, it should automatically be moved to the bottom of the task list for that day.
    *   **Task Details & Color:** Clicking on a task opens a modal popup where users can edit the task title, add extended rich-text details, and select a highlighter color for the task background. Colored tasks are rendered as cornered, distinct button-like blocks rather than just colored lines.
    *   **Task Deletion:** Users can instantly remove a task by clicking the delete button located inside the task details popup.
    *   **Automatic Rollover:** Any uncompleted tasks from past days are automatically moved to the current day upon opening the application, preventing them from being forgotten.
*   **Drag and Drop:** Users can drag tasks and drop them onto different days to reschedule them easily, or reorder them within a single day.
*   **Weekly Navigation:** Buttons to navigate to the previous or next week, and a "Jump to Today" button.
*   **Printability:** A dedicated print stylesheet so users can print their weekly plan to a physical piece of paper.
*   **Someday/Maybe List:** A dedicated horizontal section underneath the weekly grid that acts as a drop zone for tasks without a specific due date. Tasks can be dragged back and forth between days and the Someday list.

## 4. Non-Functional Requirements
*   **Performance:** The app must load instantly and respond to interactions (drag and drop) without lag.
*   **Minimalist UI:** The interface should strictly adhere to a "paper" aesthetic. No unnecessary borders, shadows, or heavy styling. Tasks should be separated by simple, subtle horizontal lines to mimic a physical planner.
*   **Dynamic Layout:** Day columns dynamically expand (accordion style) when interacted with or hovered to reveal more text. Task text uses ellipsis `...` when it overflows the column width.
*   **Responsive:** While primarily for desktop/tablet, the layout should gracefully degrade on smaller screens.
