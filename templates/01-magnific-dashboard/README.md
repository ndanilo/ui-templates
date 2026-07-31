# Magnific dashboard

Creative studio dashboard template for browsing creations, jumping into generate/upscale flows, and navigating a Magnific-style workspace.

## Stack

- Vite + React 19 + TypeScript (strict)
- CSS Modules + design tokens
- Google Fonts: Syne (display), DM Sans (UI)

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

## Design notes

- Night-studio palette: charcoal surfaces, warm parchment text, copper accent, sage secondary
- Dashboard shell with sidebar + top bar; mobile uses an off-canvas menu
- Motion: hero entrance, staggered creation cards, soft stage glow (respects `prefers-reduced-motion`)
