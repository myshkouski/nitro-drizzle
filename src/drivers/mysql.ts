import { drizzle } from "drizzle-orm/mysql2";
import { createConnection } from "mysql2/promise";
import type { ConnectionOptions } from "mysql2";
import { defineConnector, type Schema } from ".";
import { SELECT_1 } from "./internal/sql";

/**
 * MySQL datasource driver using mysql2.
 * @template TSchema - The schema type
 * @param config - Driver configuration options
 * @param schema - The Drizzle schema
 * @returns A Datasource instance
 */
export default defineConnector(async <TSchema extends Schema>(config: Options, schema: TSchema) => {
  config = "url" in config ? { uri: config.url } : config;
  const connection = await createConnection(config);
  const database = drizzle(connection, { schema, mode: "default" });
  return {
    database,
    schema,
    waitReady: async () => {
      await database.execute(SELECT_1);
    },
    close: async () => {
      await database.$client.end();
    },
  };
});

/**
 * Configuration options for the MySQL driver.
 */
export type Options =
  | {
      /**
       * Database connection URL.
       * @deprecated Use `uri` instead.
       */
      url: string;
    }
  | ConnectionOptions;
