# Design System: Vela

## Typography
*   **Primary Font:** `Inter` or `Helvetica Neue`, sans-serif.
*   **Weights:** Normal (400) for tasks, Medium (500) for dates/days, Bold (700) for month headers.

## Color Palette (Paper Theme)
*   **Background:** `#FAFAFA` (Off-white paper feel)
*   **Text Primary:** `#222222` (Soft black for readability)
*   **Text Secondary:** `#888888` (For past days or completed tasks)
*   **Borders/Lines:** `#E0E0E0` (Subtle dividers between days and tasks)
*   **Task Highlighter Colors (Pastels):** 
    *   Yellow: `#FFF9C4`
    *   Blue: `#E3F2FD`
    *   Pink: `#F8BBD0`
    *   Green: `#C8E6C9`
    *   Purple: `#E1BEE7`

## Layout & Spacing
*   The week should occupy the full viewport height.
*   Days are divided by thin vertical lines, no heavy boxes.
*   Tasks should feel like they are written directly on the page. Each task should be separated by a subtle horizontal line (`1px solid #E0E0E0`) to mimic ruled paper.
*   The Someday section sits below the week grid with a dashed top border (`2px dashed var(--border-color)`).
*   **Dynamic Columns:** Columns use a flex layout (`flex: 1`). When hovered or focused, they expand (`flex: 1.5` or similar) to reveal more content.

## Interactions & Animations
*   Hovering over a day column smoothly expands its width, compressing the others.
*   Hovering over a task should slightly reveal a grab handle or change the cursor to `grab`.
*   Clicking a completed task transitions text with a smooth strikethrough animation (`transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`).
*   The Task Details Modal should animate in with a quick fade (`animation: fadeIn 0.2s ease-out`) to prevent jarring pop-ins.
*   The background behind the modal uses a subtle blur (`backdrop-filter: blur(2px)`).

## Rich Text Editor (Tiptap)
*   The toolbar must avoid clunky generic UI. Use transparent buttons that turn `#E0E0E0` on hover or when active.
*   The editor content container must hide the default browser outline (`.ProseMirror { outline: none; }`) to maintain the raw paper aesthetic.
