import { defineNitroPlugin } from "nitropack/runtime";
import type { ReadyState } from "./types";
import { callInitHook } from "./internal/init";
import type { DrizzleInitHooks } from "./hooks";

/**
 * Nitro plugin that triggers the 'drizzle:init' hook during server initialization.
 * Used to run migration plugins at startup.
 */
export default defineNitroPlugin(async (nitro) => {
  const { readyState, waitReady } = callInitHook({
    callHook: async (name) => {
      await nitro.hooks.callHookParallel(name);
    },
    registerHook: (name, action) => {
      return nitro.hooks.hook(name, action);
    },
  });

  // TODO: should be replaced with middleware
  nitro.hooks.hook("request", (event) => {
    event.context.drizzle = {
      get readyState() {
        return readyState();
      },
      waitReady,
    };

    event.waitUntil(waitReady());
  });
});

declare module "nitropack/types" {
  interface NitroRuntimeHooks extends DrizzleInitHooks {}
}

declare module "h3" {
  interface H3EventContext {
    drizzle: {
      readonly readyState: ReadyState;
      readonly waitReady: () => Promise<void>;
    };
  }
}
