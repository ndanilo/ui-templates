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
pnpm create vite templates/my-template --template react-ts
# then set package.json name to "my-template" and add lint/typecheck/clean scripts
pnpm install
pnpm --filter my-template dev
```

Or follow the Cursor skill: `.cursor/skills/create-ui-template/SKILL.md`.

## Preview all

```bash
pnpm --filter "./templates/**" --parallel dev
```

> Note: parallel `dev` starts every template; prefer filtering a single name during day-to-day work.
