import { initHooks } from "#nitro-drizzle/runtime";
import type { HookOptions } from "./internal/hooks";
import { useInitState, type ReadyState } from "./internal/state";

export interface CallInitHookOptions extends HookOptions {}

export interface CallInitHookReturn {
  readonly readyState: () => ReadyState;
  readonly waitReady: () => Promise<void>;
}

export function callInitHook({ callHook, registerHook }: CallInitHookOptions): CallInitHookReturn {
  const state = useInitState();

  if (initHooks?.length) {
    const cleanups = initHooks.map((hookName) => {
      return registerHook(hookName, () => {
        state.init({ callHook });
        state.waitReady().finally(() => {
          for (const fn of cleanups) {
            fn();
          }
        });
      });
    });
  } else {
    state.init({ callHook });
  }

  return {
    readyState() {
      return state.readyState;
    },
    async waitReady() {
      await state.waitReady();
    },
  };
}
