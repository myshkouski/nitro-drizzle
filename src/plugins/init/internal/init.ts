import type { ReadyState } from "../types";
import { initHooks, type InitHookName } from "#nitro-drizzle/runtime";
import { drizzleInitHooks } from "../hooks";

export type CleanupFn = () => void;
export type CallHook = (name: "drizzle:init") => void | Promise<void>;
export type RegisterHook = (name: InitHookName, action: () => void | Promise<void>) => CleanupFn;

export interface DrizzleInitState {
  readonly readyState: ReadyState;
  readonly initHook: Promise<ReadyState> | null;
  init(): void;
}

class DefaultDrizzleInitState implements DrizzleInitState {
  initHook: Promise<ReadyState> | null = null;
  readyState: ReadyState = "pending";

  constructor(private readonly callHook: CallHook) {}

  init(): void {
    if (this.initHook) return;
    this.initHook = Promise.resolve(this.callHook(drizzleInitHooks.init))
      .then(() => {
        this.readyState = "done";
        return this.readyState;
      })
      .catch((err) => {
        this.readyState = "error";
        throw err;
      });
  }
}

export interface CallInitHookOptions {
  callHook: CallHook;
  registerHook: RegisterHook;
}

export interface CallInitHookReturn {
  readonly readyState: () => ReadyState;
  readonly waitReady: () => Promise<void>;
}

export function callInitHook({ callHook, registerHook }: CallInitHookOptions): CallInitHookReturn {
  const state: DrizzleInitState = new DefaultDrizzleInitState(callHook);

  if (initHooks?.length) {
    const cleanups = initHooks.map((hookName) => {
      return registerHook(hookName, () => {
        state.init();
        state.initHook?.finally(() => {
          for (const fn of cleanups) {
            fn();
          }
        });
      });
    });
  } else {
    state.init();
  }

  return {
    readyState() {
      return state.readyState;
    },
    async waitReady() {
      await state.initHook;
    },
  };
}
