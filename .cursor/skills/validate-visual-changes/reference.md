# Visual validation — reference

## Triage: full vs light validation

Reserve Playwright capture + pixelmatch for **hard** visual work. For obvious tweaks, prefer code confirmation and a quick dev glance.

| Depth | When | What to run |
|---|---|---|
| `skip` | Color token, shadow, radius, simple gap/padding, copy-only | No skill artifacts |
| `light` | Localized UI change, mild uncertainty | One capture or vision pass; no compare unless asked |
| `full` | Reference reproduce, layout/hero/responsive, explicit validation request | This skill’s full workflow |

Escalate `light` → `full` if the quick look is inconclusive.

## Viewport presets

| Name | Width | Height | Use |
|---|---|---|---|
| `desktop` | 1440 | 900 | Default desktop composition |
| `laptop` | 1280 | 800 | Narrower laptop |
| `tablet` | 768 | 1024 | Tablet |
| `mobile` | 390 | 844 | Default phone |

Always capture at `deviceScaleFactor: 1` unless the user asks for retina (`2`). Keep expected and actual at the same DPR.

## Capture script

`scripts/capture.mjs`

```bash
node .cursor/skills/validate-visual-changes/scripts/capture.mjs \
  --url <url> \
  --out <dir> \
  --name <basename> \
  --width <px> \
  --height <px> \
  [--full-page] \
  [--selector <css>] \
  [--wait-ms <n>] \
  [--dpr 1]
```

- Default waits for `networkidle`, then optional `--wait-ms` for fonts/animations.
- Prefer viewport screenshots for first-viewport validation; use `--full-page` only when the reference is a full scroll mock.
- `--selector` screenshots a single element (useful for component-level checks).

## Compare script

`scripts/compare.mjs`

Uses `pngjs` + `pixelmatch`.

```bash
node .cursor/skills/validate-visual-changes/scripts/compare.mjs \
  --expected <png> \
  --actual <png> \
  --diff <png> \
  [--threshold 0.12] \
  [--aa 0.1] \
  [--report <json>]
```

| Flag | Meaning |
|---|---|
| `--threshold` | Max allowed **fraction** of differing pixels (default `0.12`) |
| `--aa` | pixelmatch anti-aliasing sensitivity `0..1` (default `0.1`) |
| `--report` | Write machine-readable summary JSON |

Images are resized (nearest) to the smaller shared box if dimensions differ; dimension mismatch is still recorded as a warning in the report.

### Interpreting mismatch %

| Mismatch | Typical meaning |
|---|---|
| `< 3%` | Near match; often AA / font rasterization |
| `3–12%` | Noticeable but maybe acceptable for AI mocks — inspect diff heatmap |
| `> 12%` | Fail by default — layout/color/border drift |

Lower `--threshold` when locking a golden baseline for regression; keep higher when matching generative mockups.

## Structure map template

```markdown
### Structure map
- Viewport intent: desktop | mobile | both
- Regions (top → bottom): …
- Columns / grid: …
- Brand treatment: …
- Palette: bg … / text … / accent … / surface …
- Borders: … (width, color, radius)
- Shadows: none | soft | …
- Media: full-bleed | inset | none
- Motion in reference: ignore for static compare unless user asks
- UX risks: contrast … / targets … / overflow … / CTA … / clutter …
```

## Checklist detail — fidelity

### Layout & position

- Same primary reading order as the reference
- Hero / brand placement not demoted to nav-only
- Gaps between major blocks proportional to the mock (not cramped or sparse)
- No extra sections invented for “completeness”

### Borders, radius, elevation

- Match presence of strokes and dividers
- Corner radius family consistent (sharp vs soft)
- Do not add card chrome the reference lacks

### Color

- Sample dominant fills and accents from the reference when possible
- Map to CSS variables on `:root`
- Reject accidental purple-indigo / cream-terracotta defaults unless the reference uses them

### Typography

- Display face and hierarchy should feel like the mock (not Inter/Roboto/Arial/system as the voice)
- Line length and alignment (left / center) match

### Imagery

- Full-bleed when the mock is full-bleed
- No floating rounded media cards unless the mock shows them
- No overlay badges/chips on hero media unless present in the reference

## UX visual checklist

Run against **actual** screenshots and the live page. Prefer fixing blockers even when the reference is imperfect; ask before changing anything that breaks fidelity.

### Contrast & readability

- Body text and essential icons ≈ WCAG AA vs adjacent background
- Large display type still readable; avoid light-gray-on-white / dark-on-dark
- Text over imagery uses scrim, solid band, or safe crop — not raw low-contrast overlay
- Error/success states not color-only (pair with text/icon)

### Visual hierarchy & CTA

- One dominant focal point in the first viewport
- Primary CTA visually stronger than secondary/tertiary actions
- Brand remains hero-level on branded surfaces (see ui-design rules)
- Avoid competing equal-weight buttons, pill clusters, or stat strips in the hero

### Overflow, clipping & scroll

- No text, icons, or controls cut off by containers
- No unintended horizontal scroll at desktop or mobile
- Sticky headers/footers do not cover CTAs or form fields
- Long labels wrap cleanly; critical words not truncated with `…` unless intentional

### Spacing, density & alignment

- Consistent spacing scale (e.g. 4/8px rhythm) between siblings
- Edge padding ≥ ~16px on mobile; content not flush to screen edges
- Columns and card edges optically aligned across a row
- Icon + label pairs share baseline/optical center; even gaps in button groups

### Touch targets & hit areas (mobile-first)

- Interactive controls aim for ≥ 44×44px tap area (padding counts)
- Adjacent links/buttons have enough separation to avoid mis-taps
- Entire button/chip is clickable, not only the text node

### Focus, keyboard & affordances

- `:focus-visible` (or equivalent) clearly visible on links, buttons, inputs
- Focus order follows visual reading order
- Buttons look pressable; plain text that is clickable has a clear affordance
- Non-interactive panels do not use button-like chrome that invites clicks

### Responsive & breakpoints

- First viewport works on mobile without pinch-zoom to read
- Type scales down without becoming unreadable; line length stays comfortable
- Images/media reflow; no overlapping layers at narrow widths
- Nav collapses or adapts without hiding the only path to the primary CTA

### Interaction & UI states

When the template includes these paths, spot-check visually:

| State | Look for |
|---|---|
| Hover (desktop) | Subtle, consistent; not layout-shifting |
| Active / pressed | Clear pressed feedback |
| Disabled | Reduced emphasis + non-interactive cursor; still readable |
| Loading | Skeleton/spinner doesn’t jump layout wildly |
| Empty | Helpful empty copy, not a blank void |
| Error | Inline message near the field; preserved input value |

Capture hover/focus shots only when those states are part of the acceptance criteria.

### Motion & presence

- 2–3 intentional motions for hierarchy/presence — not ambient noise
- No infinite attention-stealing loops near primary content
- Honor `prefers-reduced-motion` (disable or simplify transitions)
- Animations must not cause content to appear clipped mid-transition

### Forms & inputs (when present)

- Visible labels (not placeholder-only)
- Adequate field height and spacing; errors adjacent to fields
- Autocomplete-friendly types where relevant; no mystery icons without text

### Imagery & media UX

- Meaningful crop; faces/product not cut awkwardly
- Decorative vs informative images distinguished (`alt=""` vs descriptive)
- Aspect ratios stable (no CLS-like jumps once fonts/images settle)
- Lazy/offscreen media doesn’t leave large empty holes in the first viewport

### Cognitive load & clutter

- One job per section
- Remove decorative chrome that doesn’t aid scanning
- Prefer fewer, clearer actions over many equal options

### Severity rubric

| Severity | Examples | Action |
|---|---|---|
| Blocking | Unreadable text, clipped CTA, horizontal scroll, no focus, stacked tap targets under ~24px | Must fix before PASS |
| Major | Weak primary CTA, uneven columns, poor mobile type scale | Fix in the same loop if cheap; else list as next fixes |
| Polish | Optical 2px misalignment, minor density, hover tweak | Optional; note if time allows |

## Magnific MCP (server `user-magnific`)

Always `GetMcpTools` for the tool before `CallMcpTool`.

| Step | Tool | Notes |
|---|---|---|
| Upload local ref | `creations_upload_show` | UI clients; user picks file in widget |
| Price generation | `simulate_cost` | `tool: "images_generate"` |
| Generate / edit | `images_generate` | Pass `references` for image-guided edits |
| Preview | `creations_show` | Required after generate for UI clients |
| Resolve URL | `creations_get` | Use `url` to download into `visual/expected/` |

Never invent Magnific identifiers. Never show raw UUIDs to the user unless they ask.

## Installing script dependencies

One-time per machine/clone:

```bash
npm install --prefix .cursor/skills/validate-visual-changes/scripts
npx --prefix .cursor/skills/validate-visual-changes/scripts playwright install chromium
```

Dependencies stay inside the skill’s `scripts/` folder so templates remain isolated.

## Git hygiene

Root `.gitignore` should ignore:

- `templates/*/visual/actual/`
- `templates/*/visual/diff/`
- `templates/*/visual/report.json`

Optional: commit `templates/<name>/visual/expected/*.png` as golden baselines when the team wants regression locks.