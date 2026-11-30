import { PostgreSqlContainer } from "@testcontainers/postgresql";
import { MySqlContainer } from "@testcontainers/mysql";
import type { ConfigOf } from "nitro-drizzle/runtime";
import type { StartedTestContainer } from "testcontainers";

export type Connector = () => Promise<{ container: StartedTestContainer; config: object }>;

export type TestCase = {
  driver: "postgresql" | "mysql" | "pglite" | "sqlite" | "d1";
  preset?: "cloudflare-module" | "node-listener";
  meta?: Record<string, any>;
  connector?: Connector;
};

export const testCases: TestCase[] = [
  {
    driver: "sqlite",
    meta: {
      dialect: "SQLiteSyncDialect",
      database: "BetterSQLite3Database",
      drivers: ["sqlite"],
    },
  },
  {
    driver: "pglite",
    meta: {
      dialect: "PgDialect",
      database: "PgliteDatabase",
      drivers: ["pglite"],
    },
  },
  {
    driver: "postgresql",
    async connector() {
      const container = await new PostgreSqlContainer("postgres:18-alpine").start();
      const config: ConfigOf<typeof import("nitro-drizzle/drivers/postgresql").default> = {
        url: container.getConnectionUri(),
      };
      return { container, config };
    },
    meta: {
      dialect: "PgDialect",
      database: "PostgresJsDatabase",
      drivers: ["postgresql"],
    },
  },
  {
    driver: "mysql",
    async connector() {
      const container = await new MySqlContainer("mysql:9").start();
      const config: ConfigOf<typeof import("nitro-drizzle/drivers/mysql").default> = {
        url: container.getConnectionUri(),
      };
      return { container, config };
    },
    meta: {
      dialect: "MySqlDialect",
      database: "MySql2Database",
      drivers: ["mysql"],
    },
  },
  {
    driver: "d1",
    preset: "cloudflare-module",
    meta: {
      // dialect: "unknown",
      database: "DrizzleD1Database",
      drivers: ["d1"],
    },
  },
];
