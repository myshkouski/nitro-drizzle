export default defineNitroConfig({
  compatibilityDate: "latest",
  extends: "./layers/api",
  imports: false,
  runtimeConfig: {
    drizzle: {
      content: {
        driver: "",
        mysql: {
          url: "",
        },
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
          binding: "d1_content",
        },
      },
      users: {
        driver: "",
        mysql: {
          url: "",
        },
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
          binding: "d1_users",
        },
      },
      // @ts-expect-error
      unknown: {},
    },
  },
  cloudflare: {
    deployConfig: true,
    nodeCompat: true,
    wrangler: {
      compatibility_date: "2026-11-30",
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
  typescript: {
    tsConfig: {
      compilerOptions: {
        verbatimModuleSyntax: true,
      },
    },
  },
});
