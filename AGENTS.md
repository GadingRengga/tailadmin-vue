# AI Guidelines for TailAdmin Vue

## Start here

This project is a Vue 3 + TypeScript dashboard theme using Tailwind CSS v4 and TailAdmin styling. Use `<script setup lang="ts">`, existing components, and the established Atomic Design structure. Preserve the repository's framework and Vue/TypeScript conventions.

Read the guides relevant to your task without scanning the entire project:

- [Architecture](docs/ARCHITECTURE.md): implementation locations, routing, state, and backend integration boundaries.
- [Design system](docs/DESIGN_SYSTEM.md): visual tokens, interactions, accessibility, and responsive behavior.
- [Component guide](docs/COMPONENT_GUIDE.md): component selection and usage contracts.
- [README](README.md): setup, commands, and feature overview.

The user's instructions for the current task take priority over these project guidelines. Documentation describes conventions; component source code is the source of truth for props, slots, events, and actual behavior. If they differ, inspect the code before implementing a change.

## Execution and boundaries

- Act on clear requests directly. Ask questions only for material uncertainty or missing authorization.
- For structural exploration, use the installed codebase-memory skill without starting indexing or a full scan.
- Use targeted `rg` searches; read related files and their callers as needed. Do not run full-project scans or indexing.
- Do not create, modify, delete, or run test cases, test suites, or test runners, including Vitest, PHPUnit, and Pest.
- Do not run builds, full scans, or resource-intensive processes as default verification. Prefer manual review and static checks limited to relevant files.
- Do not create or modify `context.md` or `CONTEXT.md`.
- Create additional documentation, reports, or supporting files only when the user requests them.
- Do not change database structures or create migrations without an explicit request. This repository does not currently provide a backend or database.
- When reading configuration, do not expose passwords, tokens, API keys, or other secrets. Show only relevant non-secret settings and avoid opening unnecessary secret configuration.

## Code change standards

- Preserve existing structure, naming, routes, component contracts, validation, filters, pagination, and feature behavior.
- Reuse existing components before creating new ones. Add abstractions only when there is a concrete reuse requirement.
- Separate page/domain logic from general UI components. Do not put feature-specific API calls in atoms or molecules.
- Format long parameters, conditions, objects, and attributes vertically using the file's existing indentation. Use appropriate spacing between logical blocks.
- Avoid duplication, excessive nesting, long comments, and refactoring outside the task. Preserve relevant existing comments.
- Do not format an entire file/project for a small change. Do not run `npm run format` automatically.
- Preserve TailAdmin styling: semantic tokens, Outfit, visible focus, dark mode, and consistent interaction patterns.
- For new translated UI text, add keys to both locales in `useI18n.ts`. Do not introduce a second translation system.
- Do not describe demo features as production integrations. Explain authentication, upload, and storage simulations according to their actual implementation.
- Preserve HTML sanitization and CSV formula protection. Do not disable lint rules or security protections to hide problems.

## Workflow

1. Read `git status --short` and identify existing user changes.
2. Locate relevant files using the guides and calling code; verify the APIs you intend to use.
3. Make the smallest complete change without modifying unrelated work.
4. Review affected references, data types, empty/error/loading states, dark mode, and keyboard access.
5. For UI changes, inspect a local browser at desktop and phone sizes when available; check overflow, hover, focus, and overlay focus restoration.
6. Use per-file lint or targeted syntax checks when relevant. Do not run test suites/builds. Stop temporary servers or browsers you started when finished.
7. Review the diff and run `git diff --check` when available. Report the checks actually performed and their limitations.

## Git and final communication

- Preserve existing changes, including uncommitted work. Do not revert or overwrite user work.
- Do not commit, amend, push, merge, rebase, reset, clean, or force push without corresponding user instructions.
- Local CI information or limited checks do not establish that remote CI has passed. Do not claim remote synchronization without verifying it.
- Communicate in concise Indonesian: explain what changed, the main files, checks performed, and any remaining blockers.
- Do not repeat entire code listings or create additional reports unless requested.
