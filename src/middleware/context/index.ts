import { defineMiddleware } from "nitro";
import type { Middleware } from "nitro/h3";
import { middleware as _middleware, type DrizzleEventContext } from "./internal/middleware";

/**
 * Nitro middleware that initializes the Drizzle context on each request.
 * Sets up the `drizzle` property on the event context with readiness state and wait capability.
 */
const middleware: Middleware = defineMiddleware(_middleware);

export default defineMiddleware(middleware);

declare module "nitro/h3" {
  interface H3EventContext extends DrizzleEventContext {}
}
