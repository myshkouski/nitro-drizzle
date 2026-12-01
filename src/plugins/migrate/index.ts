import { definePlugin } from "nitro";
import type { NitroAppPlugin } from "nitro/types";

import { MIGRATE_ON_INIT } from "#nitro-drizzle/migrations";
import { migrate } from "nitro-drizzle/migrations";
import { drizzleMigrationHooks, type DrizzleMigrationHooks } from "./hooks";
import { drizzleInitHooks } from "nitro-drizzle/runtime";

/**
 * Nitro plugin that runs migrations on initialization.
 * Registers hooks to run migrations for datasources configured with migrateOnInit.
 */
const plugin: NitroAppPlugin = definePlugin(async (nitro) => {
  nitro.hooks.hook(drizzleMigrationHooks.migrate, async (name) => {
    await nitro.hooks.callHook(drizzleMigrationHooks.beforeMigrate, name);
    const result = await migrate(name);
    await nitro.hooks.callHook(drizzleMigrationHooks.afterMigrate, name, result);
  });

  let hookCalled = false;
  let removeHook: () => void;
  removeHook = nitro.hooks.hook(drizzleInitHooks.init, async () => {
    if (hookCalled) return;
    hookCalled = true;
    removeHook();
    await Promise.all(
      MIGRATE_ON_INIT.map((name) => {
        return nitro.hooks.callHook(drizzleMigrationHooks.migrate, name);
      }),
    );
  });
});

export default plugin;

declare module "nitro/types" {
  interface NitroRuntimeHooks extends DrizzleMigrationHooks {}
}
