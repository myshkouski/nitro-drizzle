import { definePlugin } from "nitro";
import { callInitHook, type DrizzleInitHooks } from "nitro-drizzle/runtime";

/**
 * Nitro plugin that triggers the 'drizzle:init' hook during server initialization.
 * Used to run migration plugins at startup.
 */
export default definePlugin(async (nitro) => {
  callInitHook({
    callHook: async (name) => {
      await nitro.hooks.callHook(name);
    },
    registerHook: (name, action) => {
      return nitro.hooks.hook(name, action);
    },
  });
});

declare module "nitro/types" {
  interface NitroRuntimeHooks extends DrizzleInitHooks {}
}
