import type { EventHandlerRequest, H3Event } from "h3";
import type {
  EventHandlerRequest as NitroEventHandlerRequest,
  H3Event as NitroH3Event,
} from "nitro/h3";

import { useInitState, type DrizzleInitState } from "nitro-drizzle/runtime";

export function middleware(
  event: H3Event<EventHandlerRequest> | NitroH3Event<NitroEventHandlerRequest>,
) {
  const state = useInitState();
  event.context.drizzle = state;
  event.waitUntil(state.waitReady());
}

/** Event context extension for Drizzle. */
export interface DrizzleEventContext {
  drizzle: DrizzleInitState;
}
