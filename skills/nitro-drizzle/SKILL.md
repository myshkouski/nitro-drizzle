---
name: nitro-drizzle
description: Install, configure, and use nitro-drizzle in a Nitro application. Use this skill whenever the user needs to add Drizzle ORM to a Nitro project, configure datasources, define schemas, run migrations, or use useDatasource/useDialect/migrate at runtime. Trigger on mentions of nitro-drizzle, Drizzle + Nitro, drizzle datasources, drizzle migrations in Nitro, defining database schemas for a Nitro app, or configuring better-sqlite3/pglite/mysql2/D1 drivers with Nitro — even if the user doesn't explicitly mention 'nitro-drizzle.'
---

# nitro-drizzle

Integrate [Drizzle ORM](https://orm.drizzle.team/) into a [Nitro](https://nitro.build/) app with multiple datasources, drivers, type-safe schemas, automatic migrations, and Nitro task integration.

## Installation

```bash
npm install nitro-drizzle drizzle-orm drizzle-kit
```

Install the driver for your database (choose one or more):

```bash
npm install better-sqlite3          # SQLite
npm install @electric-sql/pglite    # PostgreSQL (pglite)
npm install mysql2                  # MySQL
npm install @cloudflare/workers-types  # Cloudflare D1
```

Drivers are optional peer dependencies — install only what you need.

## Configure the module

Add `nitro-drizzle` to `nitro.config.ts`:

```ts
import { defineNitroConfig } from "nitropack/config";

export default defineNitroConfig({
  modules: ["nitro-drizzle"],
  drizzle: {
    datasources: {
      content: { drivers: { sqlite: true, d1: true, pglite: false } },
    },
  },
});
```

Prefer object syntax (`{ sqlite: true, d1: false }`) to enable/disable drivers. The underscore prefix format (`["sqlite", "_pglite"]`) exists only for environment variable configuration — env vars can only hold strings, so `_pglite` means "disable pglite". Do not use it in `nitro.config.ts`.

### Module options

| Option          | Type                                 | Default                                                       | Description                         |
| --------------- | ------------------------------------ | ------------------------------------------------------------- | ----------------------------------- |
| `baseDir`       | `string`                             | `"./drizzle"`                                                 | Directory to search for datasources |
| `configPattern` | `ConfigPattern`                      | `["drizzle.config.{js,ts}", "drizzle-*.config.{js,ts}"]`      | Patterns to match Drizzle configs   |
| `datasources`   | `DatasourceOptions`                  | `{}`                                                          | Per-datasource driver config        |
| `migrations`    | `false \| Partial<MigrationOptions>` | `{ storageBase: "drizzle:migrations", migrateOnInit: false }` | Migration storage config            |

## Define Drizzle config and schema

Create a Drizzle config and schema under `baseDir` (default `server/drizzle/<datasource>/`).

### Config file (e.g. `server/drizzle/content/drizzle-sqlite.config.ts`)

Pass `import.meta.url` as the second argument for `drizzle-kit` compatibility:

```ts
import { defineConfig } from "nitro-drizzle/config";

export default defineConfig(
  {
    strict: true,
    dialect: "sqlite",
    out: "./sqlite/migrations",
    schema: "./sqlite/schema.ts",
    migrations: { table: "drizzle_migrations" },
  },
  import.meta.url,
);
```

### Schema file (e.g. `server/drizzle/content/sqlite/schema.ts`)

```ts
import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const posts = sqliteTable("posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  content: text("content").notNull(),
});
```

### Generate migrations

```bash
npx drizzle-kit generate --config server/drizzle/content/drizzle-sqlite.config.ts
```

## Use datasources in API routes

### `useDatasource(name, options?)`

Get a Drizzle datasource by name (cached for reuse):

```ts
import { useDatasource } from "nitro-drizzle/runtime";

export default defineEventHandler(async (event) => {
  await event.context.drizzle.waitReady();
  const { database, waitReady } = await useDatasource("content");
  await waitReady();
  const posts = await database.select().from(schema.posts).limit(10);
  return { posts };
});
```

Options: `{ autoClose?: boolean }` (default `true`) — whether to auto-close the datasource when Nitro shuts down.

### `useDialect(name, handlers)`

Type-safe dialect-specific handlers — the correct handler is resolved automatically based on the configured driver:

```ts
import { useDialect } from "nitro-drizzle/runtime";

const result = await useDialect("content", {
  sqlite: (datasource) => datasource.database.select().from(schema.posts).all(),
  postgresql: (datasource) => datasource.database.select().from(schema.posts).all(),
});
```

### `defineConfig(config, filename)`

Define a DrizzleKit-compatible config with automatic path resolution. Pass `import.meta.url` as `filename`:

```ts
import { defineConfig } from "nitro-drizzle/config";

export default defineConfig(
  { dialect: "sqlite", out: "./migrations", schema: ["./schema.ts"] },
  import.meta.url,
);
```

## Migrations

### Run migrations as a Nitro task

Enable Nitro tasks in `nitro.config.ts` (requires `experimental.tasks` or Nitro with task support), then:

```bash
npx nitro task drizzle:migrate
```

### Run migrations programmatically

```ts
import { migrate } from "nitro-drizzle/migrations";

await migrate("content");
```

### Auto-migrate on init

```ts
export default defineNitroConfig({
  modules: ["nitro-drizzle"],
  drizzle: {
    migrations: { migrateOnInit: true },
  },
});
```

## Project structure example

```
my-nitro-app/
├── nitro.config.ts
└── server/
    └── drizzle/
        ├── content/
        │   ├── drizzle-sqlite.config.ts
        │   └── sqlite/
        │       ├── migrations/*.sql
        │       └── schema.ts
        └── users/
            ├── drizzle-postgresql.config.ts
            └── postgresql/
                ├── migrations/*.sql
                └── schema.ts
```
