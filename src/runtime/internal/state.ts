import { drizzleInitHooks, type CallHook } from "./hooks";

export type ReadyState = "pending" | "done" | "error";

let state: DrizzleInitState;

export function useInitState(): DrizzleInitState {
  if (!state) {
    state = new DefaultDrizzleInitState();
  }
  return state;
}

export interface DrizzleInitState {
  readonly readyState: ReadyState;
  readonly waitReady: () => Promise<void>;
  init(options: { callHook: CallHook }): void;
}

export class DefaultDrizzleInitState implements DrizzleInitState {
  private initHook: Promise<ReadyState> | null = null;
  readyState: ReadyState = "pending";

  async waitReady() {
    if (!this.initHook) {
      throw new TypeError("waitReady called before init");
    }
    await this.initHook;
  }

  init({ callHook }: { callHook: CallHook }): void {
    if (this.initHook) return;
    this.initHook = Promise.resolve(callHook(drizzleInitHooks.init))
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
