# UI/UX best practices — reference

Expand these when auditing or implementing. Prefer the template’s existing tokens and patterns.

## Breakpoints (defaults)

Mobile-first media queries unless the template already uses desktop-first.

| Name | Width | Intent |
|---|---|---|
| `mobile` | 390px | Default phone; primary tap/read checks |
| `tablet` | 768px | Two-column starts; nav may still collapse |
| `laptop` | 1024–1280px | Optional mid check if layout is dense |
| `desktop` | 1440px | Default desktop composition |

Also spot-check **320–360** width if the audience includes small phones, and **hover-none / coarse pointer** assumptions on touch.

### Responsive principles

- **Reflow, don’t shrink** — stack columns; don’t merely scale a desktop canvas down.
- **Content priority** — on mobile, primary CTA and brand stay reachable without hunting.
- **Same information** — don’t hide critical content only on small screens without an equivalent path (e.g. menu item).
- **Touch vs pointer** — larger targets and spacing on coarse pointers; hover is enhancement, not the only affordance.
- **Type & space** — step or fluid clamp for font-size/line-height/padding; avoid tiny body text on mobile.
- **Media** — `max-width: 100%`; art-directed crops via `object-position` when needed; avoid fixed heights that clip.
- **Navigation** — disclose progressive patterns (header → menu button → drawer/panel) with focus traps and Escape-to-close when overlaying.

### Quick responsive smoke test

1. 390 width: load, no horizontal scroll, tap primary CTA, open/close nav.
2. 768 width: grid/gutters look intentional; no overlapping layers.
3. 1440 width: measure (~45–75 characters for body where reading matters); hero still one composition.
4. Rotate / short viewport (~600 high): sticky UI doesn’t eat the only CTA.

Optional captures: use `.cursor/skills/validate-visual-changes/` `capture.mjs` at each width.

---

## Information architecture & UX writing

- Lead with user outcome, not feature inventory.
- One H1 per page; descending heading levels without skipping for style.
- Buttons start with verbs (“Start trial”, “View pricing”); avoid “Click here”.
- Empty/error copy tells **what happened** and **what to do next**.
- Prefer concrete product language over filler (“seamless”, “robust”, “next-gen”).

## Visual hierarchy

- Size, weight, color, and space establish order — not outlines on everything.
- Primary action: highest contrast solid control in the action group.
- De-emphasize chrome (borders, icons) that compete with content.
- Follow hero budget from `ui-design.mdc`: brand, one headline, one support line, one CTA group, one dominant visual.

## Layout patterns

| Prefer | Avoid |
|---|---|
| Single composition hero | Card grid as the first viewport |
| Sections with one job | Multi-promo strips + stats + schedule in one band |
| Full-bleed media when promotional | Inset rounded media cards by default |
| Cards only for real interaction containers | Cards-for-decoration everywhere |
| Consistent vertical rhythm | Random 13/27/41px gaps |

## Spacing & density

- Adopt a spacing scale (4/8 or 8/16) via CSS variables.
- Mobile edge inset ≥ 16px; comfortable ≥ 20–24px when space allows.
- Group related items tighter; separate groups with clearer gaps (proximity principle).
- Don’t compensate for weak hierarchy by adding more boxes.

## Typography

- Pair one display family + one readable body family (or one family with clear weight range).
- Minimum body ~16px on mobile for marketing/read pages; line-height ~1.4–1.6 for body.
- Limit line length for paragraphs; full-bleed headlines can span wider.
- Don’t use ultra-light weights for small body text.
- Check truncation: titles may ellipsize; critical legal/CTA text must not.

## Color & contrast

- Tokenize: `--color-bg`, `--color-text`, `--color-accent`, surfaces, borders, focus ring.
- Aim WCAG AA for text and essential icons (`4.5:1` normal, `3:1` large).
- Non-text UI (icons, charts boundaries) aim `3:1` against adjacent colors.
- Focus ring must stay visible on both light and dark surfaces (two-tone ring if needed).
- Status colors alone are insufficient — pair with text/icon.

## Interaction design

- Use native interactive elements; keep hit areas generous (padding on anchors).
- Minimum spacing between adjacent tap targets ~8px.
- Cursor and hover states on desktop; equivalent pressed state on touch.
- Destructive actions confirm or are reversible when consequential.
- Disable submit while in-flight; show progress; prevent double posts.

## Forms

- Label every field visibly; placeholders are hints, not labels.
- Group related fields; one column on mobile by default.
- Show validation after submit or on blur — be consistent; don’t fight the user mid-keystroke unless needed (e.g. password rules).
- Associate errors with `aria-describedby` / `aria-invalid`.
- Respect `autocomplete` and input `type`/`mode` for mobile keyboards.
- Checkbox/radio: label click targets include text.

## Navigation & wayfinding

- Current location indicated (nav aria-current, breadcrumbs if deep).
- Skip link to main content on content-heavy pages.
- Overlays: Esc closes, focus returns to trigger, background inert/aria-hidden as appropriate.
- Don’t rely on hover menus as the only path on touch devices.

## Feedback & system status

- Loading: skeleton or inline spinner near the thing loading; avoid full-page flash for small updates.
- Success: brief confirmation near the action.
- Offline/error boundaries: human message + retry when applicable.
- Optimistic UI only when rollback is safe and clear.

## Motion

- Motion explains hierarchy (enter, emphasize CTA) — not decoration spam.
- Prefer transform/opacity; avoid animating layout properties that reflow heavily.
- Keep durations short (~150–400ms) for UI chrome.
- Always gate decorative motion:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

(Adapt to the template; prefer disabling specific animations over blunt globals when the template already does.)

## Accessibility essentials

See also `.cursor/rules/accessibility.mdc`.

- Landmarks: `header`, `nav`, `main`, `footer`.
- Keyboard: all interactive controls reachable; no `outline: none` without replacement.
- Name, role, value for custom widgets; prefer native first.
- Images: empty `alt` if decorative; otherwise concise description.
- Don’t lock zoom (`maximum-scale=1` anti-pattern).

## Inclusive & resilient UX

- Don’t assume color vision, perfect motor control, or fast networks.
- Hit areas and contrast help everyone, not only “a11y users.”
- Support keyboard and screen-reader paths for primary tasks.
- Respect safe areas on notched devices when using fixed bottom bars (`env(safe-area-inset-*)`).

## Performance as UX

- Reserve space for images/fonts to limit CLS.
- Prioritize LCP image in the hero (`fetchpriority` / eager only for true LCP).
- Avoid heavy blur filters / huge shadows as the main look if they tank scroll.
- Defer non-critical below-fold carousels/video autoplay (usually prefer muted user-initiated play).

## Content & empty states

- Design empty, loading, and error as first-class layouts.
- Onboarding: one next step, not five competing tips.
- Permissions/cam/mic: explain why before the browser prompt when relevant.

## Anti-patterns (repo-specific)

- Purple-on-white / purple–indigo gradients as default “AI look”
- Warm cream + terracotta serif cliché unless briefed
- Broadsheet hairline dense columns as default
- Glow soup, emoji decoration, rounded-full pill clusters
- Hero overlay badges/chips/stickers
- Cross-template imports to reuse a “nice” component

## Severity examples

| Severity | Examples |
|---|---|
| Blocking | Horizontal scroll at 390; primary button unreadable; menu opens but focus lost and Esc broken; form submit with no error text |
| Major | Tablet shows overlapping columns; two equal “primary” CTAs; body text ~12px on mobile; hover-only nav |
| Polish | 2px misalignment; uneven card padding; hover color slightly harsh |

## Related commands

```bash
npm run dev -w <name>
npm run typecheck -w <name>
npm run build -w <name>

# Optional visual captures (other skill)
node .cursor/skills/validate-visual-changes/scripts/capture.mjs \
  --url http://localhost:5173/ \
  --out templates/<name>/visual/actual \
  --name mobile --width 390 --height 844
```
