---
name: validate-visual-changes
description: >-
  Full visual validation for hard UI work: reproduce reference images, Playwright
  screenshots, pixel compare, and UX visual checks. Prefer lighter checks for
  obvious tweaks (color, shadow, spacing, radius). Use when matching a mockup,
  validating non-obvious layout/composition changes, visual regression, Magnific
  references, or when the user asks for complete visual validation.
---

# Validate visual changes

## Goal

Run a **complete visual validation** when the change is hard to judge by eye or code alone: reproduce a reference image in the template, **screenshot + compare**, and run a **UI/UX visual pass**.

Reusable across all `templates/<name>/` — tooling lives in this skill, not inside individual templates.

**Do not default to this full pipeline.** Prefer cheaper validation when the change is obvious (see triage below).

**Two layers (when this skill’s full path runs):**

1. **Fidelity** — matches the reference (composition, color, borders, spacing).
2. **Experience** — readable, tappable, responsive, focused, and free of common visual bugs even if the mock is silent on them.

If a UX fix would visibly contradict the reference, note it and ask before changing.

For deeper build/audit playbooks (IA, forms, motion, full responsive matrix), also use `.cursor/skills/ui-ux-best-practices/SKILL.md`.

## When to use (triage)

Decide **before** installing Playwright deps, capturing, or comparing.

### Prefer lighter validation (skip full skill pipeline)

Use code review + brief live/dev check (and `ui-ux-best-practices` if useful). **No** expected/actual/diff artifacts unless the user asks.

| Change type | Enough to do |
|---|---|
| Token/color tweak (`--color-*`, background, text, accent) | Confirm CSS variable / rule; spot-check in dev |
| Shadow, blur, opacity, border-width, radius | Confirm the property; quick glance at the component |
| Simple spacing/padding/gap on one element | Confirm token/value; no layout reflow expected |
| Copy / label text only | Read the string; skip screenshots |
| Single obvious icon swap with same size | Spot-check alignment |
| Dependency/config with no UI | Skip visual checks |

Say briefly that full visual validation was skipped and why.

### Use this skill (full or targeted)

| Situation | Depth |
|---|---|
| User provides a reference mockup / Magnific image to reproduce | Full fidelity + UX pass |
| User explicitly asks for visual validation / regression / screenshots | Full or as requested |
| Layout, grid, or section composition changed | Full or multi-viewport capture |
| First viewport / hero / brand composition | Full recommended |
| Responsive breakpoint behavior changed | Capture mobile + tablet/desktop as needed |
| Multiple properties interacting (color + layout + type) | Full or targeted compare |
| Ambiguous “does this match?” after a non-trivial edit | At least capture + vision review; compare if baseline exists |
| Contrast/overflow/stacking bugs suspected but hard to see in code | Capture + UX checklist (expected optional) |

### Middle ground

When something is slightly more than trivial but not a full redesign:

1. Implement the change.
2. Optional: **one** Playwright capture (or Read a single screenshot) of the affected view.
3. Vision/checklist on that shot only — **skip** pixelmatch unless a golden expected exists or the user wants a diff %.

Escalate to the full workflow if that quick look is inconclusive.

## Inputs

Confirm before starting the **full** pipeline (after triage says this skill applies):

| Input | Required | Notes |
|---|---|---|
| Reference image | For fidelity | Chat attachment, local path, or Magnific creation; optional for UX-only review |
| Target template | Yes | `templates/<kebab-case-name>/` |
| Viewport(s) | No | Default: `1440x900` desktop + `390x844` mobile |
| Route / URL | No | Default: template `dev` root (`/`) |
| Tolerance | No | Default pixel-diff threshold: `0.12` (12% mismatched pixels) |
| UX depth | No | Default: full experience checklist; can limit to blocking-only |
| Validation depth | No | `skip` \| `light` \| `full` — from triage; default by change type |

## Artifact layout

Store run artifacts under the template (gitignored except optional baselines):

```text
templates/<name>/visual/
  expected/     # reference / golden PNGs
  actual/       # Playwright captures
  diff/         # pixelmatch heatmaps
  report.json   # last compare summary
```

Copy or download the reference into `visual/expected/<viewport>.png` before comparing.

## Workflow

Copy and track (full path only):

```text
Visual validation:
- [ ] 0. Triage — skip | light | full
- [ ] 1. Resolve reference (if fidelity)
- [ ] 2. Analyze reference (structure map + UX risks)
- [ ] 3. Implement / adjust UI in the template
- [ ] 4. Capture screenshots (Playwright)
- [ ] 5. Compare actual vs expected (fidelity)
- [ ] 6. UI/UX visual pass (experience checklist)
- [ ] 7. Fix mismatches / UX issues and re-run until pass / report gaps
```

If triage is **skip**: implement → quick confirm → done (no steps 1–7).
If triage is **light**: implement → optional single capture/vision → done unless escalated.

### 1. Resolve reference

**User attached or has a local file**

- Prefer reading the image with the Read tool (vision).
- If Magnific processing is needed (variations, resize), call Magnific `creations_upload_show` so the user picks the file in-widget — do not ask them to re-attach in chat.
- Save a PNG into `templates/<name>/visual/expected/`.

**Magnific creation / generate a mock**

1. Discover tools on server `user-magnific` via `GetMcpTools` before calling.
2. Cost-check: `simulate_cost` with `tool: "images_generate"` and the same args.
3. Generate: `images_generate` (optionally `references: [{ type: "image", identifier }]`).
4. Preview: `creations_show` with returned identifiers.
5. Fetch URL: `creations_get` → download `url` into `visual/expected/`.

### 2. Analyze reference (structure map + UX risks)

Before coding, write a short structure map (keep in the chat or a temp note):

- **Regions** — hero, nav, sections, footer (approximate y-bands)
- **Layout** — columns, alignment, gaps, full-bleed vs inset
- **Color** — background, surfaces, text, accents (hex if visible)
- **Type** — display vs body weight/size hierarchy
- **Borders / radius / shadows** — presence, weight, corner radius
- **Imagery** — what is photo vs CSS decoration
- **UX risks in the mock** — low contrast, cramped tap targets, overflow risk, weak CTA, clutter, text-on-image

Do **not** invent purple/cream AI-default styling. Match the reference’s direction, constrained by `.cursor/rules/ui-design.mdc` and the template’s existing tokens when editing an existing app.

### 3. Implement

- Edit only the target template; never import across `templates/*`.
- Prefer CSS variables for colors/spacing extracted from the reference.
- Semantic HTML + keyboard/focus rules from accessibility rules.
- Implement the composition the reference shows — not a generic dashboard of widgets unless the reference is one.

### 4. Capture screenshots

From repo root, ensure skill script deps once:

```bash
npm install --prefix .cursor/skills/validate-visual-changes/scripts
npx --prefix .cursor/skills/validate-visual-changes/scripts playwright install chromium
```

Start the template:

```bash
npm run dev -w <name>
```

Capture (defaults to `http://localhost:5173`):

```bash
node .cursor/skills/validate-visual-changes/scripts/capture.mjs \
  --url http://localhost:5173/ \
  --out templates/<name>/visual/actual \
  --name desktop --width 1440 --height 900

node .cursor/skills/validate-visual-changes/scripts/capture.mjs \
  --url http://localhost:5173/ \
  --out templates/<name>/visual/actual \
  --name mobile --width 390 --height 844
```

Full options: [reference.md](reference.md).

### 5. Compare

```bash
node .cursor/skills/validate-visual-changes/scripts/compare.mjs \
  --expected templates/<name>/visual/expected/desktop.png \
  --actual templates/<name>/visual/actual/desktop.png \
  --diff templates/<name>/visual/diff/desktop.png \
  --threshold 0.12 \
  --report templates/<name>/visual/report.json
```

Exit code `0` = pass, `1` = fail. Read the PNG diff with the Read tool and the JSON report.

### 6. UI/UX visual pass

After fidelity is close (or in parallel when no golden expected exists), review **actual** screenshots and the live page for experience issues. Full detail: [reference.md](reference.md#ux-visual-checklist).

Priority order when fixing:

1. **Blocking** — overflow/clipping, horizontal scroll, unreadable text, inaccessible controls
2. **Interaction** — weak/missing focus, tiny touch targets, unclear primary CTA
3. **Polish** — uneven alignment, density, hierarchy, spacing rhythm, motion noise

Capture optional interaction states when relevant:

```bash
# Example: after focusing the primary CTA (use Playwright codegen or a small page.evaluate in capture)
node .cursor/skills/validate-visual-changes/scripts/capture.mjs \
  --url http://localhost:5173/ \
  --out templates/<name>/visual/actual \
  --name desktop-focus --width 1440 --height 900
```

### 7. Fix loop

On failure, inspect in order:

1. **Layout / position** — columns, alignment, section order, spacing rhythm
2. **Borders & radius** — missing/extra strokes, wrong radius
3. **Color** — background, text, accents vs reference
4. **Type scale** — display dominating brand incorrectly, wrong weight
5. **Imagery** — wrong crop, inset vs full-bleed, decorative vs real media
6. **UX blockers** — contrast, overflow, scroll, targets, focus, CTA clarity

Adjust CSS/markup → recapture → recompare + re-check UX. Cap at ~5 iterations; then report remaining diffs with concrete CSS fixes still needed.

## Validation checklist

Use on every pass/fail decision. Details in [reference.md](reference.md).

### Fidelity (vs reference)

- [ ] Overall composition matches (same primary regions)
- [ ] Element positions / alignment within ~8–16px at desktop
- [ ] Spacing rhythm consistent with reference
- [ ] Background and accent colors match (not “close enough purple”)
- [ ] Borders present/absent as in reference; weight and radius match
- [ ] No unintended cards/shadows/pills added by habit
- [ ] Desktop and mobile captures both reviewed when both viewports matter

### Experience (end-user UI/UX)

- [ ] **Contrast** — body/UI text and icons meet ~WCAG AA against their backgrounds; text on images has scrim/safe treatment
- [ ] **Hierarchy** — one clear focal path; primary CTA obvious vs secondary
- [ ] **Overflow** — no clipped text/icons; no accidental horizontal scroll at desktop or mobile
- [ ] **Spacing & density** — consistent rhythm; not cramped or sparse; safe edge padding on mobile
- [ ] **Alignment** — columns/edges optically aligned; icon+label baselines consistent
- [ ] **Touch & hit areas** — interactive controls ≥ ~44×44px on mobile; adequate gaps between targets
- [ ] **Focus** — visible focus ring on keyboard tab through primary controls
- [ ] **Responsive** — first viewport usable on mobile; type/images scale; no stacked collisions
- [ ] **States** — hover/active/disabled/loading/empty/error look intentional when those UI paths exist
- [ ] **Motion** — 2–3 purposeful motions max; `prefers-reduced-motion` honored; no distracting loops
- [ ] **Content clarity** — no truncated critical copy; labels not ambiguous; form fields labeled
- [ ] **Affordances** — links/buttons look interactive; non-clickable chrome does not look clickable
- [ ] **Semantics** — landmarks and controls follow `.cursor/rules/accessibility.mdc`

## Pass / fail report

For **skip / light**, a one-liner is enough (depth + what was checked). For **full**, end with:

```markdown
## Visual validation — <template>

**Depth:** full
**Result:** PASS | FAIL
**Fidelity:** PASS | FAIL (<mismatch % per viewport>)
**UX pass:** PASS | FAIL (N blocking / N polish)
**Viewports:** desktop 1440×900, mobile 390×844
**Artifacts:** `templates/<name>/visual/`

### Matches
- …

### Fidelity mismatches
- … (region + what to change)

### UX findings
- Blocking: …
- Polish: …

### Next fixes
- …
```

## Do not

- Run the full Playwright + compare pipeline for obvious one-property tweaks (color, shadow, radius, simple padding) unless the user asks
- Put Playwright/visual tooling inside a single template as shared runtime for others
- Commit `visual/actual/`, `visual/diff/`, or `report.json` (see root `.gitignore`)
- Treat pixel-perfect AI mock noise as mandatory — match structure, color, borders, spacing first
- Skip Magnific `simulate_cost` before generating new reference images
- Cross-import between templates to “reuse” a component for the mock

## Done when

**Skip / light:** change confirmed by code + quick look (and any light capture if used); no open doubt that needs screenshots.

**Full:**

- Expected reference is stored under `visual/expected/` (when a reference was provided)
- Actual screenshots exist for agreed viewports
- Compare script passes **or** remaining fidelity mismatches are listed with concrete fix targets
- UX checklist reviewed; blocking issues fixed or explicitly listed with fix targets
- Template still typechecks/builds if code changed
