# AGENTS.md

Guidance for AI agents working on the `nitro-drizzle` repository.

## Project

`nitro-drizzle` (v0.3.x) is a Nitro module that integrates [Drizzle ORM](https://orm.drizzle.team/) with [Nitro](https://nitro.unjs.io/) applications. It manages multiple Drizzle datasources, drivers, type-safe schemas, automatic migrations, Nitro task integration, and hot reloading.

Supported drivers: SQLite (`better-sqlite3`), PostgreSQL (`@electric-sql/pglite`), MySQL (`mysql2`), Cloudflare D1 (`wrangler` bindings / `@cloudflare/workers-types`).

## Key scripts (from `package.json`)

- `pnpm install` — install dependencies (frozen lockfile implied in CI)
- `pnpm fmt` / `pnpm fmt:check` — format / check formatting with `oxfmt`
- `pnpm lint` / `pnpm lint:fix` — lint with `oxlint`
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm test` / `pnpm test:dev` / `pnpm test:coverage` — run `vitest`
- `pnpm build` / `pnpm build:dev` — `tsdown` (build / watch); `prepack` runs `tsdown`
- `pnpm release` — `changelogen --release` (conventional commits)
- `pnpm playground` — `nitro dev --dir fixtures/blog-api`
- `pnpm playground:legacy` — `nitropack dev fixtures/blog-api-legacy`

Pre-commit (lefthook) runs `pnpm lint` and `pnpm fmt:check` on staged files.

## Code conventions

- **Module system:** ESM (`"type": "module"`). Imports use `#nitro-drizzle/*` aliases and `nitro-drizzle/*` exports mapped in `package.json` `exports`/`imports`.
- **Formatting:** `oxfmt` (see `.oxfmtrc.json`; ignores `CHANGELOG.md` and `.agents/**/*`).
- **Linting:** `oxlint` with `typescript`, `unicorn`, `oxc` plugins; `correctness` category is `error` (see `.oxlintrc.json`).
- **Tests:** `vitest`. Layout mirrors `src/` under `tests/`.
- **Types:** `tsc --noEmit` must pass. TypeScript v7.
- **Commits:** conventional commits (used by `changelogen` for releases), e.g. `feat:`, `fix:`, `chore(release):`, `test(e2e):`.

## Repository layout

```
src/
  module/        - Nitro module setup, config, resolver, externals, assets
  context/       - Drizzle context creation, codegen, config, fs, logger, virtual
  drivers/       - DB drivers (sqlite, postgresql, mysql, d1-http, internal/sql)
  dialects/      - sqlite, postgresql, mysql
  runtime/       - useDatasource, useDialect, useConfig, hooks, datasource creation
  migrations/    - migrate, useMigrations, task, virtual
  plugins/       - migrate, init (+ legacy variants)
  middleware/    - context middleware
  shared/        - shared types/variants
  utils/         - externals, nitro, assets, rollup, usePrimaryKey
fixtures/blog-api/ - Playground Nitro app (sqlite/postgresql/mysql schemas + migrations)
tests/           - Unit tests
```

## When making changes

1. Run `pnpm typecheck`, `pnpm lint`, `pnpm fmt:check`, and `pnpm test` before considering a change done.
2. If adding a new dependency, add it via `pnpm add` and update `peerDependencies`/`devDependencies` appropriately; drivers are optional peer dependencies.
3. Document user-facing changes in `README.md`; keep `CHANGELOG.md` updates to `changelogen` releases.
4. Follow existing file structure and naming in `src/`.
