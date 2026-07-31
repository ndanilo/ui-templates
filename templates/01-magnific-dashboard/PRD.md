# PRD — 01-magnific-dashboard

## Summary

Build an **awesome creative/finance-style product dashboard** in `templates/01-magnific-dashboard/`.

| Reference | Path | Use for |
|---|---|---|
| Theme / color / forms | `resources/temp/template-color-image.webp` | Visual language: dark glass surfaces, purple–magenta accents, glow, pill CTAs, frosted inputs, premium mobile-grade polish |
| Target dashboard | `resources/temp/dashboard-result.webp` | Layout & IA: sidebar app shell, KPI row, AI insights band, charts, spending progress, toolbar actions |

**Intent:** combine the **VaultX-like** visual system (theme, color, forms) with the **Vela-finance-like** dashboard composition (structure, density, widgets) into one Magnific dashboard experience.

PNG working copies (for vision / Playwright):

- `resources/temp/template-color-image.png`
- `resources/temp/dashboard-result.png`
- Golden layout baseline: `templates/01-magnific-dashboard/visual/expected/dashboard-result.png`

---

## Goals

1. Ship a self-contained Vite + React 19 + TypeScript dashboard under `templates/01-magnific-dashboard/`.
2. Match the **dashboard reference** for regions, hierarchy, and widget jobs (sidebar, header, KPIs, insights, cashflow, spending).
3. Apply the **theme reference** for color tokens, glass/form controls, CTA treatment, and atmospheric depth (not a flat light clone of the dashboard mock alone).
4. Be responsive at mobile (~390), tablet (~768), and desktop (~1440).
5. Gate progress with **`validate-visual-changes`** so visual mismatches are fixed before the next feature phase.

### Non-goals (v1)

- Real backend / live Magnific API
- Auth, multi-tenant permissions
- Pixel-perfect duplication of every chart tick if structure + color language match
- Shared UI package across templates

---

## Product framing

- **Product name in UI:** Magnific (template brand); visual language borrowed from the theme reference; layout borrowed from the dashboard reference.
- **Primary user:** creator/operator scanning balances, flows, and AI prompts in one studio-like dashboard.
- **Primary job:** understand status quickly → act (add/send/request/export/ask AI).

---

## Reference analysis

### A. Theme, color, forms — `template-color-image`

- Dark / near-black base with purple–magenta atmospheric gradients and soft glow
- Glassmorphic fields: translucent panels, thin light borders, generous radius
- Pill primary CTA with saturated purple gradient
- High-contrast white display type; muted secondary labels
- Decorative 3D / metallic coin-like hero media as depth cues (adapt tastefully for dashboard; do not clutter every card)
- Form patterns: labeled dropdowns, date field, circular specialty action

**Token direction (extract into CSS variables; refine during build):**

| Token | Intent |
|---|---|
| `--color-bg` | Deep obsidian / dark purple-black |
| `--color-surface` | Elevated glass / frosted panel |
| `--color-border` | Soft translucent white edge |
| `--color-text` | Near-white primary |
| `--color-text-muted` | Soft grey |
| `--color-accent` | Vibrant purple / magenta |
| `--color-accent-2` | Cool blue in CTA gradients |
| `--color-success` | Positive trend green (from dashboard mock) |
| `--radius-*` | Large, consistent rounding (cards ~12–16px; pills for primary buttons) |

> Repo UI rules normally discourage generic purple AI themes. **This PRD’s theme reference overrides that** for this template — follow the provided assets.

### B. Dashboard composition — `dashboard-result`

Reproduce these regions (jobs), restyled with theme A:

1. **Sidebar** — logo, search (`⌘K`), nav groups (Overview / Money / Manage), badges, AI promo card, user block  
2. **Main header** — title “Dashboard”, live status, account/date filters, Export, utility icons  
3. **KPI row** — Available balance (+ actions), Inflows, Outflows  
4. **AI insights** — multi-column tips + “Ask anything” input  
5. **Bottom row** — Cashflow bar chart + Spending ring / category bars  

First viewport on desktop should read as **one dashboard composition** (this template *is* a dashboard).

---

## Skills to use

Agents implementing this template **must** follow these project skills:

| Skill | Path | When |
|---|---|---|
| **create-ui-template** | `.cursor/skills/create-ui-template/SKILL.md` | Scaffold / normalize package scripts if the app shell is incomplete |
| **react-engineering** | `.cursor/skills/react-engineering/SKILL.md` | Structure, `const`, reuse, modular `src/`, TypeScript habits |
| **ui-ux-best-practices** | `.cursor/skills/ui-ux-best-practices/SKILL.md` | Hierarchy, a11y, forms, responsive desktop/tablet/mobile |
| **validate-visual-changes** | `.cursor/skills/validate-visual-changes/SKILL.md` | **Required gate** after each visual phase (see loop below) |

Also apply repo rules: `.cursor/rules/ui-design.mdc`, `accessibility.mdc`, `react-components.mdc`, `engineering-standards.mdc`, `project-structure.mdc` — with theme-reference override noted above.

Optional: Magnific MCP (`user-magnific`) for hero/media assets if placeholders are insufficient (`simulate_cost` before generate).

---

## Prerequisites & dependencies

Before implementation or visual validation:

```bash
# From monorepo root
npm install

# Visual validation tooling (skill-local; not inside the template runtime)
npm install --prefix .cursor/skills/validate-visual-changes/scripts
npx --prefix .cursor/skills/validate-visual-changes/scripts playwright install chromium
```

| Dependency | Location | Purpose |
|---|---|---|
| Template deps (React, Vite, TS, …) | `templates/01-magnific-dashboard/` via root workspaces | App runtime |
| `playwright`, `pngjs`, `pixelmatch` | `.cursor/skills/validate-visual-changes/scripts/` | Capture + compare |
| Chromium (Playwright browser) | Local Playwright cache | Headless screenshots |

**Do not** add Playwright as a runtime dependency of the template app.

Verify Chromium once:

```bash
npx --prefix .cursor/skills/validate-visual-changes/scripts playwright --version
```

Template scripts expected: `dev`, `build`, `lint`, `typecheck`, `clean`.

---

## Visual validation loop (required gate)

Use **`validate-visual-changes`** as a **hard gate** between phases. Do **not** start the next phase until the current phase’s visual gate passes or remaining issues are explicitly waived in writing.

### Depth policy for this project

| Change | Depth |
|---|---|
| Theme tokens only (color/shadow/radius) mid-iteration | `light` OK |
| Shell layout, KPI row, insights, charts, first viewport | **`full`** |
| Responsive pass | **`full`** (desktop + mobile minimum; tablet recommended) |
| Reproducing / matching `dashboard-result` | **`full`** |

Matching the dashboard mock is **hard visual work** → default to **full** fidelity + UX pass for layout phases.

### Artifact layout

```text
templates/01-magnific-dashboard/visual/
  expected/     # golden references (dashboard-result + optional theme crops)
  actual/       # Playwright captures
  diff/         # pixelmatch heatmaps
  report.json   # last compare summary
```

### Gate checklist (copy per phase)

```text
Visual gate — phase <N> — <name>
- [ ] 0. Triage depth: full | light
- [ ] 1. Expected reference in place under visual/expected/
- [ ] 2. Dev server running: npm run dev -w 01-magnific-dashboard
- [ ] 3. Capture desktop 1440×900 (and mobile 390×844 when required)
- [ ] 4. Compare vs expected (threshold default 0.12) OR vision review if no pixel baseline for sub-region
- [ ] 5. UX pass (contrast, overflow, targets, focus, hierarchy)
- [ ] 6. Fix loop until PASS or listed waivers
- [ ] 7. Record result in this PRD’s Phase log
```

### Commands (full gate)

```bash
npm run dev -w 01-magnific-dashboard

node .cursor/skills/validate-visual-changes/scripts/capture.mjs \
  --url http://localhost:5173/ \
  --out templates/01-magnific-dashboard/visual/actual \
  --name desktop --width 1440 --height 900

node .cursor/skills/validate-visual-changes/scripts/capture.mjs \
  --url http://localhost:5173/ \
  --out templates/01-magnific-dashboard/visual/actual \
  --name mobile --width 390 --height 844

node .cursor/skills/validate-visual-changes/scripts/compare.mjs \
  --expected templates/01-magnific-dashboard/visual/expected/dashboard-result.png \
  --actual templates/01-magnific-dashboard/visual/actual/desktop.png \
  --diff templates/01-magnific-dashboard/visual/diff/desktop.png \
  --threshold 0.12 \
  --report templates/01-magnific-dashboard/visual/report.json
```

### Fix-before-forward rule

1. Implement phase scope.  
2. Run the visual gate.  
3. If **FAIL** → fix layout/color/borders/spacing/UX blockers → recapture → recompare.  
4. Cap ~5 iterations; then document remaining mismatches with concrete next fixes.  
5. **Only then** proceed to the next phase.

Theme vs layout conflict: prefer **dashboard structure** from `dashboard-result`, and **surface/color/form language** from `template-color-image`. If a UX fix would break fidelity to either reference, note it and ask before changing.

---

## Implementation phases

### Phase 0 — Foundations

- Confirm scaffold, scripts, tokens file, fonts  
- Map CSS variables from theme reference  
- Copy/sync expected visuals  
- **Gate:** `light` — tokens + empty shell smoke (no full compare required)

### Phase 1 — App shell

- Sidebar + main header + responsive off-canvas behavior  
- **Gate:** `full` — shell against dashboard reference (regions/alignment)

### Phase 2 — KPI row + actions

- Balance / inflows / outflows cards + primary actions styled with theme CTAs/forms  
- **Gate:** `full`

### Phase 3 — AI insights + ask bar

- Insights band + ask field using glass form language from theme reference  
- **Gate:** `full` (forms emphasis)

### Phase 4 — Charts & spending

- Cashflow chart + spending ring/bars  
- **Gate:** `full`

### Phase 5 — Responsive + polish

- Mobile / tablet / desktop; motion (2–3 intentional); a11y pass via `ui-ux-best-practices`  
- **Gate:** `full` multi-viewport + UX checklist  

### Phase 6 — Done criteria

- `npm run typecheck -w 01-magnific-dashboard`  
- `npm run build -w 01-magnific-dashboard`  
- README updated  
- Final visual report PASS or waivers listed  

---

## Phase log

| Phase | Visual depth | Result | Notes |
|---|---|---|---|
| 0 Foundations | light | PASS | Tokens, fonts, scripts, expected PNGs synced |
| 1 App shell | full (vision) | PASS* | Sidebar + header + responsive menu; *pixel vs light golden waived (theme override) |
| 2 KPI row | full (vision) | PASS* | Balance / inflows / outflows + CTAs |
| 3 AI insights | full (vision) | PASS* | Insights + Ask glass field |
| 4 Charts | full (vision) | PASS* | Cashflow bars + spending ring |
| 5 Responsive | full (vision) | PASS* | Mobile menu + stacked KPIs captured |
| 6 Done | — | PASS | typecheck/build/lint green; README updated |

\* Pixelmatch vs `visual/expected/dashboard-result.png` fails (~96%) because the golden is a **light** Vela mock while implementation uses the **dark glass** theme reference. Gate uses **structure/UX vision review** per PRD theme-vs-layout rule. Capture artifacts: `visual/actual/desktop.png`, `visual/actual/mobile.png`.

---

## Success criteria

- [ ] Dashboard regions match `dashboard-result` composition (sidebar, header, KPIs, insights, chart, spending)
- [ ] Color, glass, forms, and CTA energy match `template-color-image`
- [ ] Desktop + mobile validated via `validate-visual-changes` (full gates on layout phases)
- [ ] UX checklist: no blocking contrast/overflow/target/focus issues
- [ ] Code follows `react-engineering` (reuse, modules, strict TS)
- [ ] Typecheck and build pass
- [ ] Template remains isolated (no cross-`templates/*` imports)

---

## Open questions

1. Keep product chrome labeled **Magnific**, or adopt VaultX / Vela naming from the mocks?  
2. Should chart data be static mock only, or wired to a tiny local JSON module?  
3. Any Magnific MCP-generated hero/media required for v1, or CSS/SVG atmosphere enough?
