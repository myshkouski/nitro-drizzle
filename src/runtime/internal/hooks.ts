import type { InitHookName } from "#nitro-drizzle/runtime";

export type CleanupFn = () => void;
export type RegisterHook = (name: InitHookName, action: () => void | Promise<void>) => CleanupFn;
export type CallHook = (name: "drizzle:init") => void | Promise<void>;

export interface HookOptions {
  callHook: CallHook;
  registerHook: RegisterHook;
}

export interface DrizzleInitHooks {
  "drizzle:init": () => Promise<void> | void;
}

export const drizzleInitHooks = {
  init: "drizzle:init",
} as const satisfies Record<string, keyof DrizzleInitHooks>;
