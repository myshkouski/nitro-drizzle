import { defineEventHandler, type EventHandler } from "h3";
import { middleware as _middleware, type DrizzleEventContext } from "./internal/middleware";

/**
 * Nitro middleware that initializes the Drizzle context on each request.
 * Sets up the `drizzle` property on the event context with readiness state and wait capability.
 */
const middleware: EventHandler = defineEventHandler(_middleware);

export default middleware;

declare module "h3" {
  interface H3EventContext extends DrizzleEventContext {}
}
