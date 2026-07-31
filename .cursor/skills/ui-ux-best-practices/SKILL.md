---
name: ui-ux-best-practices
description: >-
  Apply and audit UI/UX best practices for React templates: information
  architecture, visual hierarchy, accessibility, forms, motion, and responsive
  layouts for desktop, tablet, and mobile. Use when building or reviewing UI,
  improving UX, checking responsiveness, polishing a template, or before
  shipping visual work in ui-templates.
---

# UI/UX best practices

## Goal

Ensure template UI is **usable, accessible, responsive, and intentional** — not only visually styled. Apply these practices while building, and run an audit before calling UI work done.

Complements:

| Skill / rule | Role |
|---|---|
| `create-ui-template` | Scaffold a new template |
| `react-engineering` | Code structure, reuse, TS/React maintainability |
| `validate-visual-changes` | Screenshot fidelity + visual UX pass |
| `.cursor/rules/ui-design.mdc` | Composition, brand, hero budget |
| `.cursor/rules/accessibility.mdc` | Semantics, focus, contrast, motion |
| `.cursor/rules/react-components.mdc` | Component file/API/a11y specs |

This skill is the **practice playbook** (build + audit). Use `validate-visual-changes` when you need Playwright captures or reference matching; use `react-engineering` for implementation structure and reuse.
## Inputs

| Input | Required | Notes |
|---|---|---|
| Target template | Yes | `templates/<kebab-case-name>/` |
| Mode | No | `build` (while implementing) or `audit` (review existing) — default: infer from task |
| Breakpoints | No | Default: mobile `390`, tablet `768`, desktop `1440` (see [reference.md](reference.md)) |
| Scope | No | Whole app, one route, or one component |

## Workflow

```text
UI/UX practices:
- [ ] 1. Confirm mode, template, and scope
- [ ] 2. Load design + a11y rules for the template
- [ ] 3. Apply / audit by category (checklist below)
- [ ] 4. Verify responsive at mobile, tablet, desktop
- [ ] 5. Fix blockers, then majors; note polish
- [ ] 6. Optional: capture viewports via validate-visual-changes
- [ ] 7. Report findings
```

### Build mode

Apply the checklist **as you implement** — tokens first, then structure, then responsive, then states/motion. Do not ship a desktop-only layout and “fix later.”

### Audit mode

1. Run the app (`npm run dev -w <name>`).
2. Walk primary user paths (landing → CTA → key forms/nav).
3. Resize (or Playwright-capture) at **mobile, tablet, desktop**.
4. Score each checklist item; fix blockers in the same pass when in scope.

## Core checklist

Details and examples: [reference.md](reference.md).

### Information & hierarchy

- [ ] One job per section; clear page purpose in the first viewport
- [ ] Brand/product is hero-level on branded surfaces (not nav-only)
- [ ] Single clear primary CTA; secondary actions visually quieter
- [ ] Scanning works: meaningful headings, short support copy, no hero clutter

### Layout & composition

- [ ] First viewport is one composition (not a widget dashboard unless that is the product)
- [ ] Consistent spacing scale; safe edge padding on small screens
- [ ] No decorative cards/shadows/pills that don’t aid understanding
- [ ] Alignment and columns stay coherent across breakpoints

### Responsive (required trio)

- [ ] **Mobile (~390)** — readable without pinch-zoom; no horizontal scroll; tap targets ≥ ~44×44px; nav/CTA reachable
- [ ] **Tablet (~768)** — layout reflows (not a stretched phone or squashed desktop); gutters and type balanced
- [ ] **Desktop (~1440)** — comfortable measure for text; unused space is intentional, not sparse emptiness or cramped center column
- [ ] Images/media scale without cropping critical subject matter awkwardly
- [ ] Breakpoints use the template’s tokens/media queries consistently (mobile-first preferred)

### Typography & color

- [ ] Distinct display voice (avoid Inter/Roboto/Arial/system as the brand face)
- [ ] Type scale fluid or stepped cleanly across breakpoints
- [ ] Body contrast ≈ WCAG AA; text on imagery has scrim/safe treatment
- [ ] Color tokens on `:root`; accents used for meaning, not noise
- [ ] Avoid generic AI-default palettes unless the brief requires them

### Interaction & states

- [ ] Real buttons/links (not clickable `div`s); visible `:focus-visible`
- [ ] Hover/active/disabled/loading/empty/error states intentional where paths exist
- [ ] Forms: visible labels, inline errors, preserved input on failure
- [ ] Affordances clear — interactive looks interactive; static doesn’t

### Motion & feedback

- [ ] 2–3 purposeful motions max for presence/hierarchy
- [ ] `prefers-reduced-motion` honored
- [ ] No layout-jank animations; feedback is immediate on primary actions

### Accessibility & content

- [ ] Landmarks, heading order, icon-only names, informative `alt`
- [ ] Keyboard path matches visual order; dialogs/menus manage focus
- [ ] Copy is specific (no lorem/vague “Feature” cards) unless placeholder phase is explicit
- [ ] Errors and status not conveyed by color alone

### Performance perception (UI-facing)

- [ ] First viewport doesn’t rely on late-loading layout shifts
- [ ] Skeletons/placeholders if content is async
- [ ] Large media sized appropriately; lazy-load below-the-fold when sensible

## Severity

| Level | Action |
|---|---|
| Blocking | Unusable on a required breakpoint, inaccessible primary path, unreadable text, broken CTA |
| Major | Confusing hierarchy, weak responsive reflow, missing states on key flows |
| Polish | Optical alignment, density tweaks, micro-interaction refinement |

**PASS** only if no Blocking issues remain in scope. List Majors/Polish if deferred.

## Report format

```markdown
## UI/UX review — <template>

**Mode:** build | audit
**Scope:** …
**Result:** PASS | FAIL
**Breakpoints:** mobile 390 · tablet 768 · desktop 1440

### Blocking
- …

### Major
- …

### Polish
- …

### Responsive notes
- Mobile: …
- Tablet: …
- Desktop: …

### Next fixes
- …
```

## Do not

- Treat desktop-only as done
- Add complexity (extra cards, icon rows, stat strips) to look “rich”
- Fight the template’s existing visual language on small edits
- Duplicate Playwright tooling here — use `validate-visual-changes` for captures
- Import across `templates/*`

## Done when

- Checklist reviewed for the agreed scope
- Mobile, tablet, and desktop behaviors verified
- Blocking issues fixed or explicitly waived by the user
- Report delivered (audit) or practices applied in the implementation (build)
