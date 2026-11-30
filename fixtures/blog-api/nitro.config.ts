import { defineConfig } from "nitro";
import { resolve } from "pathe";

const defaultDatasourceRuntimeOptions = {
  driver: "",
  postgresql: {
    url: "",
  },
  pglite: {
    dataDir: "memory://",
  },
  sqlite: {
    url: ":memory:",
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
        d1: {
          binding: "d1_content",
        },
      },
      users: {
        ...defaultDatasourceRuntimeOptions,
        d1: {
          binding: "d1_users",
        },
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
  cloudflare: {
    deployConfig: true,
    nodeCompat: true,
    wrangler: {
      // durable_objects: {
      //   bindings: [
      //     {
      //       name: "server",
      //       class_name: "$DurableObject",
      //     },
      //   ],
      // },
      vars: {
        NITRO_DRIZZLE_CONTENT_DRIVER: "d1",
        NITRO_DRIZZLE_USERS_DRIVER: "d1",
      },
      d1_databases: [
        {
          database_name: "content",
          binding: "d1_content",
        },
        {
          database_name: "users",
          binding: "d1_users",
        },
      ],
    },
  },
});
