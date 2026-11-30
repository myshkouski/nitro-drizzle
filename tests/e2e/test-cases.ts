import { PostgreSqlContainer } from "@testcontainers/postgresql";
import { MySqlContainer } from "@testcontainers/mysql";
import type { ConfigOf } from "nitro-drizzle/runtime";
import type { StartedTestContainer } from "testcontainers";
import { createConnection } from "node:net";

function waitForTcp(
  host: string,
  port: number,
  timeoutMs = 60_000,
  intervalMs = 500,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const attempt = (): void => {
      const socket = createConnection({ host, port });
      const finish = (err?: Error): void => {
        socket.destroy();
        if (!err) {
          resolve();
          return;
        }
        if (timeoutMs <= Date.now() - start) {
          reject(err);
          return;
        }
        setTimeout(attempt, intervalMs);
      };
      socket.setTimeout(2_000);
      socket.once("connect", () => finish());
      socket.once("timeout", () =>
        finish(new Error(`waitForTcp: timeout connecting to ${host}:${port}`)),
      );
      socket.once("error", (err) => finish(err));
    };
    attempt();
  });
}

export type Connector = () => Promise<{ container: StartedTestContainer; config: object }>;

export type NitroRuntime = {
  legacy: boolean;
};

export type NodePreset<TNitroRuntime extends NitroRuntime> = TNitroRuntime extends { legacy: true }
  ? "node-listener"
  : "node-middleware";

export type TestCase<TNitroRuntime extends NitroRuntime> = {
  driver: "postgresql" | "mysql" | "pglite" | "sqlite" | "d1";
  preset?: "cloudflare-module" | NodePreset<TNitroRuntime>;
  meta?: Record<string, any>;
  connector?: Connector;
};

export function useTestCases<TNitroRuntime extends NitroRuntime>(): TestCase<TNitroRuntime>[] {
  return [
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
        await waitForTcp(container.getHost(), container.getPort());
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
}
