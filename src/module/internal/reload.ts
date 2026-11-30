import type { Nitro as LegacyNitro } from "nitropack/core";
import type { Nitro } from "nitro/types";
import type { Plugin } from "rollup";
import { pkgName } from "nitro-drizzle/meta";
import type { ContextOptions } from "nitro-drizzle/context";

/** Options for the reload plugin. */
export type ReloadPluginOptions = Pick<ContextOptions, "baseDir">;

/**
 * Creates a Rollup plugin that watches the base directory and triggers a Nitro restart on changes.
 * @param nitro - The Nitro instance
 * @param options - Reload plugin options
 * @returns A Rollup plugin
 */
export function reloadPlugin(nitro: Nitro | LegacyNitro, options: ReloadPluginOptions): Plugin {
  return {
    name: `${pkgName}:rollup:watch`,

    buildStart() {
      this.addWatchFile(options.baseDir);
    },

    async watchChange(id) {
      if (id.startsWith(options.baseDir)) {
        // @ts-expect-error
        await nitro.hooks.callHook("restart");
      }
    },
  };
}
