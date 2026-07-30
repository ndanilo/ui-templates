# UI Templates

Monorepo of **independent React UI templates**. Each template under `templates/` is a self-contained app (Vite + React + TypeScript) that can be developed, built, and shipped on its own.

## Requirements

- Node.js >= 24
- npm (bundled with Node)

## Layout

```
ui-templates/
├── templates/          # One folder per independent React template
│   └── <name>/         # Vite + React + TypeScript app
├── .cursor/rules/      # AI / engineering conventions
├── AGENTS.md           # Agent entrypoint for this repo
└── package.json        # Workspace root (no app code here)
```

## Commands

| Command | Description |
|---|---|
| `npm install` | Install all workspace deps |
| `npm run dev -w <name>` | Dev server for one template |
| `npm run build -w <name>` | Production build for one template |
| `npm run build` | Build all templates |
| `npm run lint` | Lint all templates |
| `npm run typecheck` | Typecheck all templates |

## Adding a template

1. Create `templates/<kebab-case-name>/` as a Vite React-TS app.
2. Set `package.json` `name` to match the folder name.
3. Expose scripts: `dev`, `build`, `lint`, `typecheck`, `clean`.
4. Add a short `README.md` describing purpose, stack, and how to run.
5. Keep the template **independent** — no imports from sibling templates.

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [AGENTS.md](./AGENTS.md) for conventions.

## License

[MIT](./LICENSE)
