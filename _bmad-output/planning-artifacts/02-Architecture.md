# System Architecture: Vela Planner

## 1. Tech Stack
*   **Frontend Framework:** React (bootstrapped with Vite) for efficient UI updates and state management.
*   **Styling:** Vanilla CSS using CSS Variables for theming (e.g., Paper Light Mode, Dark Mode). No utility frameworks like Tailwind to ensure custom aesthetic control.
*   **Data Persistence:** LocalStorage (Phase 1) for immediate saving of tasks without a backend.
*   **Drag and Drop:** `@dnd-kit` (Core, Sortable, Utilities) for accessible, robust dragging between columns and lists.
*   **Rich Text Editor:** `@tiptap/react` and `@tiptap/starter-kit` for headless formatting within task details.

## 2. Data Models
### Task Object
```json
{
  "id": "uuid",
  "text": "Task description",
  "details": "<p>Rich HTML string from Tiptap</p>",
  "color": "default", // e.g., 'default', 'yellow', 'blue', 'pink', 'green', 'purple'
  "completed": false,
  "date": "YYYY-MM-DD", // Or the literal string "someday" if in the Someday list
  "order": 0 // For sorting within a day
}
```

## 3. Component Architecture
*   `App Container`: Manages global layout and wraps the app in `<DndContext>`.
*   `useTasks Hook`: Handles all `tasks` state, sorting, Drag-and-Drop mutations, and `localStorage` syncing.
*   `Header`: Contains week navigation (Prev, Next, Current Month/Year).
*   `WeekGrid`: The main 7-column layout.
*   `DayColumn`: Represents a single day, handles dropping of tasks. Contains a subtle active task counter.
*   `SomedaySection`: A horizontal list beneath the week grid for unassigned tasks, acting as a valid drop zone.
*   `TaskItem`: Represents a single task. Handles dragging via `useSortable`. Checked tasks automatically sort to the bottom.
*   `TaskModal`: An overlay to edit a task's title and rich text `details` using the custom `RichTextEditor`.
