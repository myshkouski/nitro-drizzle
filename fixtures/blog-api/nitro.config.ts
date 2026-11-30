import { defineConfig } from "nitro";
import { resolve } from "pathe";

const defaultDatasourceRuntimeOptions = {
  driver: "sqlite",
  postgresql: {
    url: "",
  },
  pglite: {
    dataDir: "memory://",
  },
  sqlite: {
    url: ":memory:",
  },
  d1: {
    binding: "content",
  },
  mysql: {
    url: "",
  },
} as const;

export const serverDir = resolve(import.meta.dirname, "server");
export const drizzleDir = resolve(serverDir, "db/drizzle");

export default defineConfig({
  debug: true,
  serverDir,
  renderer: false,
  modules: ["nitro-drizzle"],
  runtimeConfig: {
    drizzle: {
      content: {
        ...defaultDatasourceRuntimeOptions,
      },
      users: {
        ...defaultDatasourceRuntimeOptions,
      },
      // @ts-expect-error
      unknown: {},
    },
  },
  drizzle: {
    baseDir: drizzleDir,
    migrations: {
      migrateOnInit: true,
    },
    datasources: {
      content: {
        drivers: ["postgresql", "pglite", "sqlite", "d1", "mysql"],
      },
      users: {
        drivers: ["postgresql", "pglite", "sqlite", "d1", "mysql"],
      },
    },
    // @ts-expect-error
    unknownModuleOptions: {},
  },
});
