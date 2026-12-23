# TailAdmin Vue — Atomic Design Starter Kit

A dashboard theme built with Vue 3, TypeScript, Vite, and Tailwind CSS v4, following TailAdmin styling. Includes reusable components, admin/authentication layouts, and example pages for projects, tables, forms, calendars, Kanban, and Gantt.

This theme is a frontend foundation. Authentication and some data flows remain demos; backend, database, and server upload integrations are not included.

## Guides for developers and AI

| Document | Use it for |
| --- | --- |
| [AGENTS.md](AGENTS.md) | AI operating rules, change boundaries, verification, and Git. |
| [Architecture](docs/ARCHITECTURE.md) | Folder structure, routing, state, and backend integration points. |
| [Design system](docs/DESIGN_SYSTEM.md) | Consistent colors, typography, borders, focus, hover, tooltips, and responsive behavior. |
| [Component guide](docs/COMPONENT_GUIDE.md) | Component selection, model/prop/event/slot contracts, and usage examples. |

Start with `AGENTS.md`, then read the guides relevant to your change. Inspect component implementations before adding new props or behavior.

## Running the project

Use a Node.js 22.x release that meets the dependency engines in `package-lock.json` (at least 22.13.0 on the 22.x release line for the current dependencies).

```bash
npm ci
npm run dev
```

If you need local environment configuration, copy `.env.example` to `.env` and set the required non-secret values. `VITE_APP_NAME` is used in document titles. `VITE_*` values are accessible in the browser bundle; do not put server secrets there.

Use the URL printed by Vite. Visit `/trial` to see component patterns on one page, `/forms` for input examples, and `/components` for the UI showcase.

## Stack

| Area | Implementation |
| --- | --- |
| UI | Vue 3, Composition API, `<script setup lang="ts">`. |
| Language | Strict TypeScript. |
| Bundler | Vite 8 and the Vue plugin. |
| Styling | Tailwind CSS v4, TailAdmin tokens, Outfit font. |
| Routing | Vue Router 5, lazy imports, layout metadata, and a demo auth guard. |
| Icons | `@lucide/vue`. |
| HTML | DOMPurify through `sanitizeHtml`. |
| Tooling | ESLint 10, Prettier, GitHub Actions; Vitest dependencies are available. |

Exact versions follow `package-lock.json`; avoid changing dependencies as part of ordinary UI work.

## Features and demo boundaries

- The dashboard summarizes the same project data source used by project lists/details.
- `useProjects` supports in-memory project operations; changes disappear after reload.
- `useAuth` provides a default demo user and stores the session profile in `localStorage`. Login/registration are not server authentication, and password reset does not send email.
- Light/dark mode, five accent presets, EN/ID locale selection, and collapsed sidebar state are persisted in the browser. Translation coverage is incomplete.
- The desktop sidebar is 290px/90px wide; the header is 64px tall. Mobile layouts, breadcrumbs, a command palette, and a customization panel are included.
- `DataTable` provides client search/sorting/pagination, selection, column visibility, and filter slots. Pages still own domain filters and export scope.
- The financial chart uses sample data, with monthly views and quarterly aggregation.
- File upload prepares files and local previews with simulated progress; it does not send files to an endpoint.
- CSV export creates browser downloads with cell escaping and spreadsheet formula-prefix protection.

## Structure overview

```text
public/                  Static assets and logos
src/
  components/
    atoms/               Basic controls
    molecules/           UI compositions and overlays
    organisms/           Tables, boards, charts, editors, and layout sections
    templates/           AdminLayout and AuthLayout
  composables/           Shared state and behavior
  pages/                 Pages and the project module
  router/                Routes, guards, and document titles
  utils/                 HTML sanitization and CSV export
  App.vue                Layout selection and RouterView
  main.ts                Application entry point
  style.css              TailAdmin tokens and base styles
docs/                    Implementation guides
AGENTS.md                AI operating instructions
```

## Pages

| Area | URL |
| --- | --- |
| Dashboard | `/` |
| Projects | `/projects`, `/projects/create`, `/projects/:id` |
| Workspace | `/tables`, `/kanban`, `/gantt`, `/calendar` |
| Forms and showcases | `/forms`, `/wizard`, `/components`, `/trial` |
| Account and invoice | `/settings`, `/invoice` |
| Demo authentication | `/login`, `/register`, `/forgot-password` |
| Not found | Any URL that does not match a route. |

`App.vue` selects the layout; use `meta.layout: 'auth'` for authentication routes. Admin pages requiring a session use `meta.requiresAuth: true`. History-routing deployments need a fallback to `index.html`.

## Commands and usage boundaries

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server. |
| `node node_modules/eslint/bin/eslint.js src/path/File.vue` | Targeted lint for a relevant file. |
| `npm run lint` | Project-wide lint; not the default check for small changes. |
| `npm run typecheck` | Type checking across the source without emitting files. |
| `npm run build` | Type checking followed by a production build. |
| `npm run preview` | Preview an existing build. |
| `npm run format` | Format all source files; avoid for small changes. |

The package includes `test` and `test:watch` scripts. Under the project rules in `AGENTS.md`, AI agents must not create/modify/run tests or run builds/resource-intensive processes by default. The existing CI workflow runs lint, type checks, tests, and a build; its presence does not authorize running them locally.

This documentation does not claim that all these checks have been run or passed. Report the checks actually performed for each change.

## Visual reference

Styling and logo assets reference [TailAdmin Vue](https://github.com/TailAdmin/vue-tailwind-admin-dashboard). Use this repository's components/tokens as the implementation reference for new features to keep the result consistent.
