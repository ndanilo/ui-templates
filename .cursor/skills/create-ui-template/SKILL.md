---
name: create-ui-template
description: >-
  Scaffold a new independent React UI template in this monorepo under
  templates/<name>. Use when the user asks to add, create, or scaffold a new
  UI template, landing page, or demo app in ui-templates.
---

# Create UI template

## Goal

Add a **self-contained** Vite + React + TypeScript app at `templates/<kebab-case-name>/` that follows repo rules (isolation, UI design, component specs).

## Steps

1. **Confirm name** — `kebab-case`, unique under `templates/`.
2. **Scaffold** (from repo root):

```bash
npm create vite@latest templates/<name> -- --template react-ts
```

3. **Normalize `package.json`**
   - `"name": "<name>"` (match folder)
   - Scripts: `dev`, `build`, `lint`, `typecheck`, `clean`
   - Example:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "typecheck": "tsc -b --pretty false",
    "clean": "rimraf dist"
  }
}
```

4. **Install** — `npm install` from repo root.
5. **Design foundation** before pages of JSX:
   - CSS variables on `:root` (color, type, space)
   - Distinct typography (not Inter/Roboto/Arial/system as display voice)
   - Atmosphere (gradient / image / pattern) — not flat fill alone
6. **Implement UI** following `.cursor/rules/ui-design.mdc`, `react-components.mdc`, `.cursor/skills/ui-ux-best-practices/SKILL.md`, and `.cursor/skills/react-engineering/SKILL.md`:
   - One first-viewport composition; brand-first on branded surfaces
   - Hero budget respected; no hero overlay badges
   - Responsive at mobile, tablet, and desktop
   - Reuse components; modular `src/` layout; `const`/strict TS habits
   - 2–3 intentional motions; honor `prefers-reduced-motion`
7. **Document** — `templates/<name>/README.md` with purpose, stack, run commands.
8. **Verify**:

```bash
npm run typecheck -w <name>
npm run build -w <name>
```

Optionally audit UX with `ui-ux-best-practices` and code structure with `react-engineering` before calling the template done.

## Do not

- Import from other `templates/*`
- Put app code at the repo root
- Add shared UI packages unless the user asks
- Ship generic purple/cream AI-default aesthetics

## Done when

- Template runs via `npm run dev -w <name>`
- Build and typecheck pass
- README exists
- Visual direction is intentional and template-specific
