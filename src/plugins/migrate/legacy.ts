import { defineNitroPlugin } from "nitropack/runtime";
import type { NitroAppPlugin } from "nitropack/types";
import { migrate } from "nitro-drizzle/migrations";

import { MIGRATE_ON_INIT } from "#nitro-drizzle/migrations";
import { drizzleMigrationHooks, type DrizzleMigrationHooks } from "./hooks";
import { drizzleInitHooks } from "nitro-drizzle/runtime";

/**
 * Nitro plugin that runs migrations on initialization.
 * Registers hooks to run migrations for datasources configured with migrateOnInit.
 */
const plugin: NitroAppPlugin = defineNitroPlugin(async (nitro) => {
  nitro.hooks.hook(drizzleMigrationHooks.migrate, async (name) => {
    await nitro.hooks.callHook(drizzleMigrationHooks.beforeMigrate, name);
    const result = await migrate(name);
    await nitro.hooks.callHook(drizzleMigrationHooks.afterMigrate, name, result);
  });

  nitro.hooks.hookOnce(drizzleInitHooks.init, async () => {
    await Promise.all(
      MIGRATE_ON_INIT.map((name) => {
        return nitro.hooks.callHookParallel(drizzleMigrationHooks.migrate, name);
      }),
    );
  });
});

export default plugin;

declare module "nitropack/types" {
  interface NitroRuntimeHooks extends DrizzleMigrationHooks {}
}
