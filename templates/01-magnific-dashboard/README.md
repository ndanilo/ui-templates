# Magnific dashboard

Dark-glass product dashboard template for Magnific. Layout follows a Vela-style finance shell (sidebar, KPIs, AI insights, cashflow, spending); visual language follows the VaultX-like theme reference (purple–magenta glass, glow, frosted forms).

See [PRD.md](./PRD.md) for phases, skills, and visual validation gates.

## Stack

- Vite + React 19 + TypeScript (strict)
- CSS Modules + design tokens
- Fonts: Space Grotesk (display), Manrope (UI)

## Run

From the monorepo root:

```bash
npm install
npm run dev -w 01-magnific-dashboard
```

## Scripts

| Script | Command |
|---|---|
| Dev | `npm run dev -w 01-magnific-dashboard` |
| Build | `npm run build -w 01-magnific-dashboard` |
| Typecheck | `npm run typecheck -w 01-magnific-dashboard` |
| Lint | `npm run lint -w 01-magnific-dashboard` |
| Clean | `npm run clean -w 01-magnific-dashboard` |

## Visual validation

```bash
npm install --prefix .cursor/skills/validate-visual-changes/scripts
npx --prefix .cursor/skills/validate-visual-changes/scripts playwright install chromium
```

Capture/compare commands are documented in `PRD.md`.
