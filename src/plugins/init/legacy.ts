import { defineNitroPlugin } from "nitropack/runtime";
import { callInitHook } from "../../runtime/callInitHook";
import type { DrizzleInitHooks } from "nitro-drizzle/runtime";

/**
 * Nitro plugin that triggers the 'drizzle:init' hook during server initialization.
 * Used to run migration plugins at startup.
 */
export default defineNitroPlugin((nitro) => {
  callInitHook({
    callHook: async (name) => {
      await nitro.hooks.callHookParallel(name);
    },
    registerHook: (name, action) => {
      return nitro.hooks.hook(name, action);
    },
  });
});

declare module "nitropack/types" {
  interface NitroRuntimeHooks extends DrizzleInitHooks {}
}
