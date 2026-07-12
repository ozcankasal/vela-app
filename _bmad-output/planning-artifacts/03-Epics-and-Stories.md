# Epics and Stories

## Epic 1: Foundation and UI Layout
*   **Story 1.1:** Setup the HTML skeleton and CSS variables for the paper aesthetic.
*   **Story 1.2:** Build the responsive 7-column grid for Monday-Sunday.
*   **Story 1.3:** Build the application header with week navigation controls.

## Epic 2: Core Task Management
*   **Story 2.1:** Implement adding a task by clicking on a day column.
*   **Story 2.2:** Implement `TaskModal` for editing task title and extended details.
*   **Story 2.3:** Implement marking a task as completed/uncompleted.
*   **Story 2.4:** Automatically move completed tasks to the bottom of the day's list.
*   **Story 2.5:** Save and load tasks from LocalStorage.

## Epic 3: Drag and Drop Interactions
*   **Story 3.1:** Integrate `@dnd-kit/core` and `SortableContext`.
*   **Story 3.2:** Make tasks draggable elements using `useSortable`.
*   **Story 3.3:** Make day columns valid drop targets.
*   **Story 3.4:** Update the task's assigned date and order in state/storage upon a successful drop.

## Epic 4: Polish and Print
*   **Story 4.1:** Add micro-animations for task completion and hovering.
*   **Story 4.2:** Create a CSS print stylesheet to hide navigation and optimize for physical paper.
*   **Story 4.3:** Create a print CSS stylesheet to ensure the app prints perfectly on A4/Letter paper.

## Epic 5: The Someday Section
*   **Story 5.1:** Design and implement a horizontal "Someday" component below the main grid.
*   **Story 5.2:** Turn the "Someday" area into a valid `@dnd-kit` droppable zone.
*   **Story 5.3:** Support drag-and-drop between the day columns and the Someday section.

## Epic 6: Rich Text Editing
*   **Story 6.1:** Install headless rich text editor (`@tiptap/react`).
*   **Story 6.2:** Create a custom, minimalist formatting toolbar (bold, italic, list).
*   **Story 6.3:** Replace the basic textarea in the `TaskModal` with the rich text editor.

## Epic 7: Task Color Coding
*   **Story 7.1:** Add pastel color palette variables to the global stylesheet.
*   **Story 7.2:** Add a color picker swatch row to the Task Details modal.
*   **Story 7.3:** Update task background colors dynamically based on the selected color.

## Epic 8: Accordion Grid & Typography
*   **Story 8.1:** Refactor week grid to use flexbox for dynamic column sizing.
*   **Story 8.2:** Expand day columns smoothly on hover/focus.
*   **Story 8.3:** Reduce task font size and implement CSS text truncation (ellipsis).

## Epic 9: Automatic Task Rollover
*   **Story 9.1:** Intercept localStorage payload on initial application load.
*   **Story 9.2:** Evaluate all tasks against the current system date.
*   **Story 9.3:** Mutate the date property of past, uncompleted tasks (excluding 'someday' tasks) to today's date before initial render.

## Epic 10: Task Deletion
*   **Story 10.1:** Implement `deleteTask` logic in the state hook.
*   **Story 10.2:** Add a minimalist delete icon/button to the `TaskModal` component.
*   **Story 10.3:** Connect the button to instantly remove the task and close the modal.

## Epic 11: Hover Interactions & Checkbox Removal
*   **Story 11.1:** Remove standard HTML checkboxes from `SortableTaskItem`.
*   **Story 11.2:** Add a fade-in "Complete" button that only appears on task hover.
*   **Story 11.3:** Apply a cornered border-radius and background color change when hovering over a task.

## Epic 12: Colored Task Button Styling
*   **Story 12.1:** Modify CSS so colored tasks render as cornered buttons (e.g., `border-radius: 6px`).
*   **Story 12.2:** Remove the bottom border for colored tasks and add distinct padding/margins.

## Epic 13: Stacked Weekend Layout
*   **Story 13.1:** Refactor `App.jsx` to split the week array into weekdays and weekend.
*   **Story 13.2:** Render the weekend days vertically inside a new `.weekend-column` container.
*   **Story 13.3:** Apply CSS logic so `.weekend-column` expands horizontally on hover, but the nested weekend days remain a 50/50 vertical split without overlapping borders.

## Epic 14: Thick Day Header Lines
*   **Story 14.1:** Modify CSS to add a thick border-bottom to the day header to match Tweek's aesthetic.

## Epic 15: Remove Vertical Column Borders
*   **Story 15.1:** Remove `border-left` from `.day-column` and `.weekend-column` to maximize horizontal space and enhance the minimalist aesthetic.

## Epic 16: Compact Layout
*   **Story 16.1:** Decrease side margins/padding of `.app-container` and remove max-width to allow the grid to fill the screen.
*   **Story 16.2:** Decrease `line-height` and vertical padding on tasks to create a tighter, denser list.

## Epic 17: Someday Scroller
*   **Story 17.1:** Add a vertical scroller (`overflow-y: auto`) and a `max-height` constraint to the Someday section so it doesn't push the week grid off the screen when filled with tasks.
