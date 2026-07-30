# Contributing

## Setup

```bash
corepack enable
pnpm install
```

## Workflow

1. Create a branch from `master` (or the default branch).
2. Work inside a single template when possible: `templates/<name>/`.
3. Keep templates independent — no cross-template imports.
4. Run checks for the template you touched:

```bash
pnpm --filter <name> lint
pnpm --filter <name> typecheck
pnpm --filter <name> build
```

5. Open a PR with a short summary of *why* and how to preview the template.

## New templates

- Folder and package name: `kebab-case`.
- Stack: Vite + React + TypeScript unless there is a strong reason otherwise.
- Include `README.md` with purpose, screenshots (optional), and scripts.
- Follow `.cursor/rules/` and `AGENTS.md`.

## Commit style

Prefer concise, imperative messages focused on why:

- `add landing template for SaaS waitlist`
- `fix hero contrast on mobile for atelier-home`
- `chore: tighten gitignore for vite caches`

## License

By contributing, you agree that your contributions are licensed under the MIT License.
