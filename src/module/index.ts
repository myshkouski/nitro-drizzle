import type { NitroModule as LegacyNitroModule } from "nitropack/types";
import type { NitroModule } from "nitro/types";
import type { ConsolaInstance } from "consola";
import { defu } from "defu";
import { resolve } from "pathe";
import { resolveAlias } from "pathe/utils";

import {
  createContext,
  type ConfigPattern,
  type ContextOptions,
  type MigrationOptions,
} from "nitro-drizzle/context";
import type { VirtualModules, MaybePromise, NitroHookName } from "nitro-drizzle/shared";
import { pkgName } from "nitro-drizzle/meta";

import { updateServerAssets } from "./utils/assets";
import { addInlineExternals, addNoExternals } from "./utils/externals";

import { extendNitroTsConfig } from "./internal/types";
import { createResolver } from "./internal/resolver";
import { reloadPlugin } from "./internal/reload";
import { addPlugin } from "./internal/rollup";
import { isLegacy } from "./utils/nitro";

/**
 * Datasource-specific configuration options mapped by datasource name.
 */
export type DatasourceOptions = Record<
  string,
  {
    drivers: readonly string[] | { [name: string]: boolean };
  }
>;

declare module "nitropack/types" {
  interface NitroOptions {
    drizzle?: ModuleOptions;
  }
}

declare module "nitro/types" {
  interface NitroOptions {
    drizzle?: ModuleOptions;
  }
}

export interface ModuleOptions {
  /**
   * Directory to search datasources
   */
  baseDir?: string;
  /**
   * Patterns to search Drizzle configs
   */
  configPattern?: ConfigPattern;

  datasources?: DatasourceOptions;

  /**
   * Enable migrations storage
   */
  migrations?: false | Partial<MigrationOptions>;
}

/**
 * Resolved module configuration with required fields.
 */
export type ModuleConfig = Required<ModuleOptions> & {
  migrations: false | Required<MigrationOptions>;
};

/**
 * Creates the default module configuration options.
 * @returns The default module configuration
 */
export function createDefaultOptions() {
  return {
    baseDir: "./drizzle",
    configPattern: ["drizzle.config.{js,ts}", "drizzle-*.config.{js,ts}"],
    datasources: {},
    migrations: {
      storageBase: "drizzle:migrations",
      migrateOnInit: false,
    },
  } as const satisfies ModuleConfig;
}

/**
 * Merges user-provided module options with defaults.
 * @param options - Optional module configuration overrides
 * @returns The resolved module configuration
 */
export function defineModuleConfig(options?: ModuleOptions): ModuleConfig {
  return defu(options, createDefaultOptions());
}

const module: LegacyNitroModule & NitroModule = {
  name: pkgName,
  async setup(nitro) {
    const logger = nitro.logger.withTag(pkgName) as ConsolaInstance;
    const moduleConfig = defineModuleConfig(nitro.options.drizzle);

    const resolver = createResolver(nitro.options.rootDir, {
      alias: nitro.options.alias,
    });

    const serverDir = isLegacy(nitro) ? nitro.options.srcDir : nitro.options.serverDir;
    if (!serverDir) {
      logger.info("No server directory configured.");
      return;
    }

    const baseDir = resolve(serverDir, resolveAlias(moduleConfig.baseDir, nitro.options.alias));

    // TODO: middleware registration should be moved to context.
    nitro.options.handlers.push({
      route: "",
      handler: resolver.resolve(
        "nitro-drizzle/middleware/context" + (isLegacy(nitro) ? "/legacy" : ""),
      ),
      middleware: true,
    });

    const contextOptions: ContextOptions = {
      legacy: isLegacy(nitro),
      cwd: process.cwd(),
      resolver: resolver,
      baseDir,
      logger,
      configPattern: moduleConfig.configPattern,
      datasources: { ...moduleConfig.datasources },
      migrations: moduleConfig.migrations || void 0,
      get initHooks() {
        const hooks: NitroHookName[] = [];
        if (nitro.options.preset.startsWith("cloudflare")) {
          if (nitro.options.preset.endsWith("durable")) {
            hooks.push("cloudflare:durable:init", "cloudflare:durable:alarm");
          }
          hooks.push(
            "request",
            "cloudflare:email",
            "cloudflare:queue",
            "cloudflare:scheduled",
            "cloudflare:tail",
            "cloudflare:trace",
          );
        }
        return hooks;
      },

      tasks: nitro.options.experimental.tasks
        ? (tasks) => {
            nitro.options.tasks ||= {};
            Object.assign(nitro.options.tasks, tasks);
          }
        : void 0,

      plugins(plugins) {
        nitro.options.plugins.push(
          ...plugins.map((plugin) => resolver.resolve(plugin).replace(/\.mjs$/, "")),
        );
      },

      virtualModules(modules: VirtualModules): MaybePromise<void> {
        Object.assign(nitro.options.virtual, modules);
      },

      async types(declarations): Promise<void> {
        const virtual = {
          ...declarations.virtual,
        };

        const augmentations = {
          ...declarations.shared,
          ...declarations.runtime,
          ...declarations.module,
        };

        if (isLegacy(nitro)) {
          nitro.hooks.hook("types:extend", async (types) => {
            const tsConfig = (types.tsConfig ||= {});
            await extendNitroTsConfig(nitro, tsConfig, augmentations, virtual);
          });
        } else {
          const tsConfig = (nitro.options.typescript.tsConfig ||= {});
          await extendNitroTsConfig(nitro, tsConfig, augmentations, virtual);
        }
      },

      assets(assets) {
        updateServerAssets(nitro.options, assets);
      },

      externals(modules) {
        if (isLegacy(nitro)) {
          addInlineExternals(nitro.options, modules);
        } else {
          addNoExternals(nitro.options, modules);
        }
      },
    };

    const context = createContext(contextOptions);

    if (isLegacy(nitro)) {
      nitro.hooks.hook("rollup:before", async (nitro, config) => {
        await addPlugin(config, reloadPlugin(nitro, { baseDir }));
      });
    } else {
      nitro.hooks.hook("build:config", async (nitro, config) => {
        if ("rollup" == config.builder) {
          await addPlugin(config.rollup, reloadPlugin(nitro, { baseDir }));
        } else {
          // TODO: implement
          logger.warn(
            `Watching "${baseDir}" is not yet supported using "${config.builder}" builder.`,
          );
        }
      });
    }

    await context.init();
  },
};

export default module;

export { addInlineExternals, updateServerAssets, isLegacy as isLegacyNitro };
