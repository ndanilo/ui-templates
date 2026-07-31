---
name: react-engineering
description: >-
  Standardize React + TypeScript app development in ui-templates: const and
  block scoping, component reuse, modular architecture, hooks/state, typing,
  and maintainable folder layouts. Use when implementing features, refactoring
  a template, reviewing React code quality, structuring modules, or evolving
  an application for long-term maintenance.
---

# React engineering

## Goal

Develop each `templates/<name>/` app in a **consistent, modular, easy-to-evolve** way: predictable language habits, reuse before rewrite, clear module boundaries, and React/TypeScript practices that keep maintenance cheap.

Complements:

| Skill / rule | Role |
|---|---|
| `create-ui-template` | Scaffold a new template |
| `ui-ux-best-practices` | UX / responsive quality |
| `validate-visual-changes` | Visual fidelity & screenshot checks |
| `.cursor/rules/engineering-standards.mdc` | Repo-wide TS/React/git baselines |
| `.cursor/rules/react-components.mdc` | Component file/API/a11y specs |
| `.cursor/rules/project-structure.mdc` | Template isolation in the monorepo |

This skill is the **implementation playbook** inside a single template. Never import across `templates/*`.

## Inputs

| Input | Required | Notes |
|---|---|---|
| Target template | Yes | `templates/<kebab-case-name>/` |
| Mode | No | `build` \| `refactor` \| `review` — infer from the task |
| Scope | No | Feature, route, or whole `src/` |

## Workflow

```text
React engineering:
- [ ] 1. Confirm template, mode, scope
- [ ] 2. Match existing folder/naming/style in that template
- [ ] 3. Prefer reuse → extend → extract (in that order)
- [ ] 4. Implement with language + React standards (checklist)
- [ ] 5. Keep modules small and boundaries clear
- [ ] 6. Verify typecheck/lint/build for the workspace
- [ ] 7. Report structure decisions / follow-ups (review mode)
```

## Core standards

Details: [reference.md](reference.md).

### Language & style

- [ ] **`const` by default**; `let` only when reassignment is required; never `var`
- [ ] Declare variables in the **narrowest block** that needs them (no function-wide “bag” of lets)
- [ ] Prefer **early returns** over deep nesting
- [ ] Immutable updates for state/objects/arrays (spread, `map`/`filter`) — don’t mutate props or state in place
- [ ] No `any`; prefer precise types and discriminated unions
- [ ] Named exports for components/hooks/utils unless the template already standardizes differently

### Components & reuse

- [ ] **Reuse first** — extend props/variants of an existing component before adding a near-duplicate
- [ ] Extract a new component only when it has a clear name, reuse, or readability win (not one-file-per-div)
- [ ] One component per file; filename matches component name
- [ ] Presentational UI vs data/orchestration: keep fetch/side effects in route/page or hooks
- [ ] Composition (`children`, slots) over prop explosion / copy-paste JSX
- [ ] Shared UI within the template lives under something like `src/components/`; feature-specific under the feature folder

### Modular architecture

- [ ] **Colocate** by feature: component + styles + small hook/helpers together
- [ ] Depend **inward**: pages/features → components/hooks → utils/types — avoid cycles
- [ ] Pure helpers in `utils/` (or colocated `*.ts`) with no React imports when possible
- [ ] Domain types in `types/` or next to the feature; export what other modules need
- [ ] No cross-template imports; no “shared package” unless the user explicitly asks
- [ ] Keep modules focused — split when a file mixes unrelated concerns or exceeds comfortable review size

### React runtime

- [ ] Functional components only
- [ ] Prefer deriving values during render over redundant state
- [ ] Effects only for syncing with external systems; clean up subscriptions/timers
- [ ] Don’t add `useMemo` / `useCallback` by default (follow template / React Compiler guidance)
- [ ] Use modern APIs the template already uses when appropriate (`useEffectEvent`, `startTransition`, `useDeferredValue`)
- [ ] Explicit **loading / error / empty** UI for async paths
- [ ] Keys stable and unique among siblings; never use random keys on remount-sensitive lists

### State & data

- [ ] Lift state only as high as necessary; prefer local state
- [ ] Prefer controlled inputs when the parent needs the value; otherwise keep local
- [ ] URL/search params for shareable UI state when routing exists
- [ ] Side effects and data loading behind hooks (`useX`) with a clear contract
- [ ] Avoid prop-drilling through many layers — compose, context sparingly for true cross-tree concerns

### Maintainability & evolution

- [ ] Names describe intent (`UserMenu`, `formatPrice`) — not `Thing2`, `Helper`, `Temp`
- [ ] Small, focused diffs; no drive-by refactors outside scope
- [ ] Delete dead code; don’t leave commented-out blocks
- [ ] Dependencies: add only when platform/CSS/existing code aren’t enough; install from repo root
- [ ] Public component props typed and minimal; avoid leaking implementation details
- [ ] When changing behavior, preserve existing visual language and file conventions of that template

## Suggested `src/` shape (adapt to the template)

```text
src/
  main.tsx
  App.tsx
  styles/          # global tokens, reset
  components/      # reusable UI primitives/sections
  features/        # optional: feature folders (page UI + hooks)
  hooks/           # shared hooks
  utils/           # pure helpers
  types/           # shared types (optional)
  assets/          # images/fonts as needed
```

Match whatever the template already uses; don’t reshuffle the tree “for purity” unless asked.

## Verify

```bash
npm run typecheck -w <name>
npm run lint -w <name>
npm run build -w <name>
```

## Review report (review / refactor mode)

```markdown
## React engineering — <template>

**Mode:** build | refactor | review
**Scope:** …
**Result:** PASS | FAIL

### Strengths
- …

### Blocking
- … (reuse missed, mutation, `any`, cyclic imports, effect misuse)

### Major
- … (oversized modules, prop drilling, unclear boundaries)

### Suggestions
- …

### Next steps
- …
```

## Do not

- Create a new component that duplicates an existing one with minor style tweaks — add a variant instead
- Introduce abstractions for a single use “just in case”
- Mix unrelated features in one god component/file
- Use `var`, unconstrained `any`, or mutate React state/props
- Import from other `templates/*`
- Add `useMemo`/`useCallback` habitually “for performance”

## Done when

- Checklist applied for the agreed scope
- Reuse opportunities taken or explicitly deferred with reason
- Module boundaries remain clear; no new cycles
- Typecheck (and lint/build when part of the task) pass for the workspace
