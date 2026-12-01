import { defineNitroPlugin } from "nitropack/runtime";
import { callInitHook } from "../../runtime/callInitHook";
import { useInitState, type DrizzleInitHooks, type DrizzleInitState } from "nitro-drizzle/runtime";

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

  // TODO: should be replaced with middleware
  nitro.hooks.hook("request", (event) => {
    const state = useInitState();
    event.context.drizzle = state;
    event.waitUntil(state.waitReady());
  });
});

declare module "nitropack/types" {
  interface NitroRuntimeHooks extends DrizzleInitHooks {}
}

declare module "h3" {
  interface H3EventContext {
    drizzle: DrizzleInitState;
  }
}
