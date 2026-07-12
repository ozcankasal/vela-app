# Vela

A minimalist weekly planner built with the [BMad Method](https://docs.bmad-method.org/) — designed to feel like paper, not software.

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Made with](https://img.shields.io/badge/made%20with-React%20%2B%20Vite-646CFF)

---

## Overview

Vela is an extremely minimalist weekly planner built around a clean, paper-like aesthetic. There are no complex menus, no clutter, no generic to-do-app chrome — just a week, laid out the way you'd sketch it on paper.

What makes this project interesting isn't just the app itself, but *how* it was built: entirely through an AI coding assistant, guided by the **[BMad Method](https://docs.bmad-method.org/)** (Build More Architect Dreams) — a framework that assigns the AI strict, well-defined personas instead of letting it improvise. The result was a 17-Epic product lifecycle completed without the usual "AI forgets the architecture three prompts in" problem.

If you want the full write-up on why LLMs tend to drift on larger builds and how persona-based context files solve that, see [How It Was Built](#how-it-was-built) below.

## Screenshots

<p>
  <img src="docs/screenshots/vela-week-view.png" alt="Vela weekly grid view" width="49%" />
  <img src="docs/screenshots/vela-task-detail.png" alt="Vela task detail view" width="49%" />
</p>

## Features

- 📋 **Weekly grid** — a clean, borderless 7-day layout with a stacked weekend column to give weekdays more horizontal room
- 🖱️ **Drag and drop** — reorder and move tasks between days with `@dnd-kit`
- 📝 **Rich text notes** — expand any task into a full note editor powered by `@tiptap/react`
- 🔁 **Automatic rollover** — unfinished tasks from past days move to "Today" automatically on load
- 🎨 **Paper-like aesthetic** — off-white background, pastel accents, zero drop-shadows, thin hairline borders instead of boxes
- ✨ **Micro-interactions** — hover-to-reveal completion checks, pill-style colored tasks, accordion-style column expansion on hover
- 💾 **Local persistence** — everything is saved to `localStorage`, no backend required

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Drag & drop | `@dnd-kit` |
| Rich text | `@tiptap/react` |
| Icons | `lucide-react` |
| Styling | Vanilla CSS (no Tailwind, by design) |
| Storage | Browser `localStorage` |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ozcankasal/vela-app.git
cd vela-app

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for production

```bash
npm run build
```

## How It Was Built

Vela was built entirely with an AI coding assistant guided by the [BMad Method](https://docs.bmad-method.org/). If you've ever tried building a non-trivial, pixel-perfect web app purely through an LLM, you've likely run into the same wall: the model forgets scope, architecture, or design constraints within a few prompts, and the codebase slowly turns into a pile of inconsistent, disconnected pieces.

The BMad Method addresses this by splitting the roles a model is normally forced to juggle at once — product owner, UX designer, software architect, developer — into separate, persistent context files (personas) inside the repository. Before writing any code, the AI reads these files and knows exactly which "hat" it's wearing.

Vela's repository was seeded with the following persona files under `.bmad-core/agents/`:

| File | Role | What it enforced |
|---|---|---|
| `po.md` | Product Owner | The strict product vision — a paper-like, menu-free planner, deliberately kept away from typical to-do-app clutter |
| `pm.md` | Project Manager | Epic and story tracking, preventing the AI from skipping ahead before finishing the current phase |
| `architect.md` | Architect | The tech stack: React 18, Vite, `@dnd-kit` for drag-and-drop, and vanilla CSS instead of Tailwind |
| `ux-expert.md` | UX Expert | The design system — off-white backgrounds (`#FAFAFA`), pastel accents, and thin gray (`#E0E0E0`) borders for the "paper" feel |
| `dev.md` / `qa.md` | Developer / QA | Coding standards and testing conventions |

The very first instruction given to the AI, before any code was written, was simple: *read and internalize the BMAD files first.*

### Development phases

The project moved through 17 Epics across three broad phases:

**Phase 1 — Foundations (Epics 1–5).** The Architect persona locked in the Vite + React setup and a pure flexbox 7-day grid. `@dnd-kit` was integrated for drag-and-drop between days. The UX persona's "paper-like" requirement kept the AI away from heavy drop-shadows or generic component-library styling, favoring thin `1px solid` borders that mimic ruled notebook lines instead.

**Phase 2 — Core functionality (Epics 6–10).** A `useTasks.js` hook synced state to `localStorage`. A `@tiptap/react`-based modal was added for rich task notes. The standout feature here was automatic rollover: the Product Owner persona required that incomplete tasks from past days never get silently lost — they now move to "Today" automatically whenever the app loads.

**Phase 3 — Polish and micro-interactions (Epics 11–17).** This is where the BMad Method's value showed most clearly. Rather than a vague "make it feel more refined" instruction, each UI refinement got its own implementation plan and updated BMAD artifacts:

- Hover-to-reveal completion checks, replacing standard HTML checkboxes
- Pill-style colored tasks (rounded corners, no underline) instead of plain colored text
- A stacked weekend column (Saturday/Sunday sharing one column) to free up horizontal space for weekdays, with all vertical borders between columns removed
- Pure-CSS accordion expansion, where hovering a day column flexes it wider and reveals truncated task text

Because the Project Manager persona tracked every one of these Epics individually, the AI never lost track of what was done or what came next.

## Reproducing This Approach

Want to build something similar using an AI assistant and the BMad Method? Here's the practical path:

**1. Scaffold the persona files** before writing any code:

```bash
mkdir vela && cd vela
mkdir -p .bmad-core/agents
touch .bmad-core/agents/{po,pm,architect,ux-expert,dev}.md
```

Ask your AI assistant to act as a "BMAD Master" and fill these files in with strict, specific rules for your project — the more concrete, the better.

**2. Scaffold the app** and install the persona-mandated dependencies:

```bash
npx create-vite@latest ./ --template react
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-placeholder
npm install lucide-react
```

**3. Drive development through the personas.** Example prompts:

- *"Read the BMAD files in `.bmad-core/agents/`. Acting as PM, produce a `task.md` broken into Epics. Then, acting as Developer, implement Epic 1."*
- *"We want a borderless grid — remove the vertical lines between day columns. First act as UX Expert and update the design rules, then apply the CSS changes as Developer."*

**4. Iterate in small, well-defined Epics**, testing continuously with `npm run dev` and building for production with `npm run build` once a phase is complete.

## Key Takeaways

Three rules worth keeping in mind for any AI-assisted coding project:

1. **Don't let the model improvise.** Write a requirements doc (`PRD.md`) and require the AI to read it before writing code.
2. **Separate concerns explicitly.** Use persona files. For any UI change: UX persona updates the spec first, Developer persona implements it second.
3. **Break work into micro-Epics.** Even something as small as "make the day-header border heavier" got its own Epic in this project. That granularity is what makes pixel-perfect output possible.

## References

- [BMad Method — official documentation](https://docs.bmad-method.org/)
- [BMAD-METHOD on GitHub](https://github.com/bmad-code-org/BMAD-METHOD)

## License

MIT — see [LICENSE](LICENSE) for details.