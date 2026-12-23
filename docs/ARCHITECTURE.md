# Architecture and Implementation Flow

See [AGENTS.md](../AGENTS.md) for AI operating guidelines. Read the relevant component/composable for detailed contracts rather than inferring APIs from component names.

## Stack and rendering flow

Vue 3 Composition API, strict TypeScript, Vite, Tailwind CSS v4, Vue Router, and `@lucide/vue`. The `@/` alias points to `src/`, configured in `vite.config.ts` and `tsconfig.json`.

Rendering flow: `index.html` → `src/main.ts` → `src/App.vue` → layout template → `RouterView` → page → components.

`App.vue` selects `AuthLayout` when `route.meta.layout === 'auth'`; other routes use `AdminLayout`. Pages do not need to wrap themselves in another layout.

## Responsibility map

| Location | Responsibility |
| --- | --- |
| `src/components/atoms/` | Basic controls: buttons, inputs, badges, avatars, tooltips, and indicators. |
| `src/components/molecules/` | UI compositions: cards, selects, dropdowns, pickers, tabs, modals, drawers, and dialogs. |
| `src/components/organisms/` | Complex sections: header/sidebar, tables, wizards, charts, calendars, boards, and editors. |
| `src/components/templates/` | Admin and authentication page shells. |
| `src/pages/` | Feature/page composition; the project module lives in `pages/projects/`. |
| `src/composables/` | Reusable state and behavior. |
| `src/router/index.ts` | Routes, layout metadata, authentication guard, and document titles. |
| `src/utils/` | HTML sanitization and CSV export. |
| `src/style.css` | TailAdmin tokens, base styles, focus, scrollbars, and reduced motion. |
| `public/` | Static assets, including TailAdmin logos and the favicon. |

Component and composable directories have `index.ts` barrel exports. Use them for public APIs already exported there. Direct imports are acceptable for internal implementations, types not yet exported, or avoiding circular dependencies. Do not duplicate existing types.

## Routing and navigation

Current routes:

| Area | Routes |
| --- | --- |
| Dashboard | `/` |
| Projects | `/projects`, `/projects/create`, `/projects/:id` |
| Workspace | `/kanban`, `/gantt`, `/calendar`, `/tables` |
| Forms and gallery | `/forms`, `/wizard`, `/components`, `/trial` |
| Account and invoice | `/settings`, `/invoice` |
| Demo authentication | `/login`, `/register`, `/forgot-password` |
| Not found | `/:pathMatch(.*)*` |

Admin routes use `meta.requiresAuth: true`. The guard redirects missing sessions to `/login?redirect=...`. Tab titles combine `meta.title` and `VITE_APP_NAME`, with an application-name fallback. Admin breadcrumbs use route metadata; titles and breadcrumbs are not yet fully localized.

When adding a page:

1. Place it in `src/pages/` or the appropriate feature directory.
2. Register a lazy import, `name`, `meta.title`, and authentication requirements in the router.
3. Add a menu item in `AppSidebar.vue` if the page belongs in primary navigation; use EN/ID translation keys.
4. Check the destination list in `CommandPalette.vue` if the page should appear in navigation search.
5. Use the layout selected by `App.vue`; do not add a second sidebar, toast container, or global dialog to a page.

## Composables and state boundaries

| Composable | Current behavior |
| --- | --- |
| `useAuth` | Shared demo session using a module-level ref; the profile is stored in `localStorage`. A default demo user is available when no saved data exists. A saved `null` means signed out. This is not server-verified identity. |
| `useProjects` | Shared in-memory project data, including create/update/delete and timelines. Changes do not survive reloads and no API is called. |
| `useTheme` | Light/dark mode and five accent presets, applied to the DOM and persisted in `localStorage`. |
| `useI18n` | `en`/`id` locales, local dictionaries, and persisted locale selection. `t(key, fallback?)` checks the active locale, then the supplied fallback, then returns the key. It does not automatically fall back to the EN dictionary. |
| `useForm` | Per-call values and errors; `validate`, `validateField`, `reset`, and caller-managed `isSubmitting`. It does not send requests. |
| `useToast` | Shared toast list; `addToast(title, message?, variant?, duration?)`. |
| `useConfirm` | Promise-based confirmation displayed by `ConfirmDialog`. A new request resolves the previous confirmation with `false`. |
| `useFloatingPanel` | Popup positioning, Teleport to the nearest overlay/body, outside-click handling, and focus restoration. Import directly from its composable file. |
| `useOverlay` | Overlay stacking, scroll lock, focus trapping, Escape, and focus restoration. Import directly from its composable file. |

`AdminLayout` mounts one `ToastContainer` and one `ConfirmDialog`. `AuthLayout` mounts toasts but no `ConfirmDialog`; do not use global confirmation in the auth layout without providing its host.

Kanban, Gantt, and calendar components accept data through `v-model`; each uses internal demo data when no model is provided. The financial chart uses internal sample data rather than API responses. Example profile/notification data also does not establish server integration.

## Backend integration

There is no shared HTTP client or API layer yet. Start with the actual backend contract before adding an integration; do not invent endpoints, fields, permissions, or token handling.

- Place requests and response mapping in the appropriate feature/composable layer. UI components receive props and emit events.
- Client-side authentication guards do not replace server authorization. Match sessions, expiry, logout, and redirects to the backend contract.
- `VITE_*` variables are public in the browser bundle; do not store server secrets there.
- An API setting in the example environment file does not automatically enable network requests.
- `BaseFileUpload` emits `File[]` through `change`; progress is simulated by default. Setting `:simulate-progress="false"` does not perform a server upload either.
- Manage loading, failures, server validation, and empty states in the owning feature. Do not show success notifications before the real operation succeeds.

## HTML, CSV, and browser boundaries

`sanitizeHtml` uses DOMPurify with an allowlist and link/style restrictions. Use sanitized output when rendering HTML through `v-html`; retain any required backend validation/sanitization.

Use `toCsvString`/`downloadCsv` from `src/utils/exportCsv.ts`. Both preserve cell escaping and spreadsheet formula-prefix neutralization. Do not replace them with `rows.join(',')`.

Some utilities and composables depend on the DOM, `File`, `Blob`, or `localStorage`. Do not assume SSR support without deliberate adaptation. Deployments using history routing need application URLs to fall back to `index.html`.
