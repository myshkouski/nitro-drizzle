import { defineMiddleware } from "nitro";
import { useInitState, type DrizzleInitHooks, type DrizzleInitState } from "nitro-drizzle/runtime";
import type { Middleware } from "nitro/h3";

/**
 * Nitro middleware that initializes the Drizzle context on each request.
 * Sets up the `drizzle` property on the event context with readiness state and wait capability.
 */
const middleware: Middleware = defineMiddleware((event): void => {
  const state = useInitState();
  event.context.drizzle = state;
  event.waitUntil(state.waitReady());
});

export default middleware;

declare module "nitro/types" {
  interface NitroRuntimeHooks extends DrizzleInitHooks {}
}

/** Event context extension for Drizzle. */
export interface DrizzleEventContext {
  drizzle: DrizzleInitState;
}

declare module "nitro/h3" {
  interface H3EventContext extends DrizzleEventContext {}
}
