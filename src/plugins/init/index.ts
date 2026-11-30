import { definePlugin } from "nitro";
import { drizzleInitHooks, type DrizzleInitHooks } from "./hooks";

/**
 * Nitro plugin that triggers the 'drizzle:init' hook during server initialization.
 * Used to run migration plugins at startup.
 */
export default definePlugin(async (nitro) => {
  await nitro.hooks.callHook(drizzleInitHooks.init);
});

declare module "nitro/types" {
  interface NitroRuntimeHooks extends DrizzleInitHooks {}
}
