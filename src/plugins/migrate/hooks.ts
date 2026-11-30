import type { MigrationResult } from "nitro-drizzle/migrations";
import type { DatasourceRegistry } from "nitro-drizzle/runtime";

/** Type for migration hooks registered for each datasource. */
export interface DrizzleMigrationHooks {
  "drizzle:migrate:before": (datasource: keyof DatasourceRegistry & string) => Promise<void> | void;
  "drizzle:migrate": (datasource: keyof DatasourceRegistry & string) => Promise<void> | void;
  "drizzle:migrate:after": (
    datasource: keyof DatasourceRegistry & string,
    result: MigrationResult,
  ) => Promise<void> | void;
}
const MIGRATION_HOOK_KEY = "drizzle:migrate" as const;

export const drizzleMigrationHooks = {
  migrate: MIGRATION_HOOK_KEY,
  beforeMigrate: `${MIGRATION_HOOK_KEY}:before`,
  afterMigrate: `${MIGRATION_HOOK_KEY}:after`,
} as const satisfies Record<string, keyof DrizzleMigrationHooks>;
