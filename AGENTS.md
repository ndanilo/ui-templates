# Agent guide — ui-templates

This repository hosts **multiple independent React UI templates** in an npm workspaces monorepo. Read this before creating or editing templates.

## Goals

- Each template is a complete, runnable React app under `templates/<name>/`.
- Templates do **not** share runtime code with each other.
- Shared knowledge lives in docs and `.cursor/rules/`, not in a shared UI package (unless explicitly introduced later).
- Output should look intentional and production-ready — not generic AI UI.

## Stack defaults (new templates)

| Concern | Choice |
|---|---|
| Bundler | Vite |
| UI | React 19 + TypeScript (strict) |
| Styling | CSS Modules or plain CSS with design tokens; Tailwind only if the template needs utility-first |
| Routing | React Router when multi-page |
| Package manager | npm (workspaces) |
| Node | >= 24 |

## Where things live

| Path | Purpose |
|---|---|
| `templates/<name>/` | One independent template |
| `.cursor/rules/` | Persistent engineering & UI rules for agents |
| `.cursor/skills/` | Repeatable workflows (scaffold, React engineering, UI/UX, visual validation) |
| `AGENTS.md` | This file — agent orientation |
| `CONTRIBUTING.md` | Human contribution workflow |

## Non-negotiables

1. **Isolation** — never import across `templates/*`.
2. **One composition** — first viewport reads as a single designed composition, not a dashboard of widgets (unless the template *is* a dashboard).
3. **Brand first** — branded surfaces put the product/brand at hero level, not only in nav.
4. **Accessibility** — semantic HTML, keyboard reachability, visible focus, sufficient contrast.
5. **No secrets** — never commit `.env` with real values; use `.env.example` only.
6. **Match the template** — when editing an existing template, preserve its visual language and file conventions.

## Creating a new template

Prefer the project skill `.cursor/skills/create-ui-template/SKILL.md`. Minimum checklist:

1. Scaffold Vite React-TS in `templates/<kebab-case-name>/`.
2. Align `package.json` name/scripts with workspace conventions.
3. Define CSS variables for color, type, spacing early.
4. Ship intentional motion (2–3 purposeful animations), not noise.
5. Document run/build in the template `README.md`.

While implementing UI, follow `.cursor/skills/ui-ux-best-practices/SKILL.md` (hierarchy, a11y, responsive desktop/tablet/mobile) and `.cursor/skills/react-engineering/SKILL.md` (structure, reuse, TypeScript/React standards).

## React engineering

Prefer the project skill `.cursor/skills/react-engineering/SKILL.md` when implementing or reviewing React/TypeScript code inside a template.

- Language habits (`const`, block scope), component reuse, modular architecture.
- Hooks/state/effects, typing, maintainable folder layouts, evolution-friendly refactors.
- Complements `.cursor/rules/engineering-standards.mdc` and `react-components.mdc`.

## UI/UX best practices

Prefer the project skill `.cursor/skills/ui-ux-best-practices/SKILL.md` when building or auditing template UI for UX quality and responsiveness.

- Covers hierarchy, layout, typography, color, forms, motion, accessibility, and performance-as-UX.
- Requires checks at mobile (~390), tablet (~768), and desktop (~1440).
- For screenshot compare / reference matching, use `validate-visual-changes`.

## Validating visual changes

Prefer the project skill `.cursor/skills/validate-visual-changes/SKILL.md` for **hard** visual work: reproducing a reference mockup, layout/composition changes, or explicit screenshot/regression checks.

- **Skip or light-check** obvious tweaks (color, shadow, radius, simple spacing, copy) — do not run the full Playwright pipeline by default.
- Reference may come from a user image or Magnific MCP (`user-magnific`).
- Full path: Playwright capture, compare, and UX visual pass; artifacts under `templates/<name>/visual/`.

## Rules to load

Agents should follow `.cursor/rules/` — especially project structure, engineering standards, UI design, and React component specs.
