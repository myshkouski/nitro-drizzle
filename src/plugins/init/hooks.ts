export interface DrizzleInitHooks {
  "drizzle:init": () => Promise<void> | void;
}

export const drizzleInitHooks = {
  init: "drizzle:init",
} as const satisfies Record<string, keyof DrizzleInitHooks>;
