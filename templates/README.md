# Templates

Each subdirectory is an **independent** React application.

## Conventions

| Rule | Detail |
|---|---|
| Naming | `kebab-case` folder = package `name` |
| Stack | Vite + React + TypeScript (strict) |
| Scripts | `dev`, `build`, `lint`, `typecheck`, `clean` |
| Isolation | No imports from sibling templates |
| Docs | Every template has its own `README.md` |

## Create one

```bash
npm create vite@latest templates/my-template -- --template react-ts
# then set package.json name to "my-template" and add lint/typecheck/clean scripts
npm install
npm run dev -w my-template
```

Or follow the Cursor skill: `.cursor/skills/create-ui-template/SKILL.md`.

## Preview all

```bash
npm run dev --workspaces --if-present
```

> Note: that starts every template; prefer `-w <name>` during day-to-day work.
