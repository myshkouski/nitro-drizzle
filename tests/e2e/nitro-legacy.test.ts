import { afterAll, beforeAll, describe } from "vitest";
import { buildLegacyNitro } from "./nitro-legacy";
import { setupNitroTest } from "./setup-test";
import { buildNitro } from "./nitro";
import type { StartedTestContainer } from "testcontainers";
import { hash } from "ohash";
import { testCases } from "./test-cases";

const nitroRootDir = "tests/e2e/nitro-legacy";

describe("legacy nitro", async () => {
  describe.each(testCases)("driver: $driver", (testCase) => {
    const { driver, preset, connector, meta } = testCase;
    let container: StartedTestContainer | null;
    let runtimeDriverConfig: any | undefined;

    beforeAll(async () => {
      if (connector) {
        const db = await connector();
        container = db.container;
        runtimeDriverConfig = db.config;
      }
    }, 120_000);

    afterAll(async () => {
      await container?.stop();
    });

    setupNitroTest({
      meta,
      async createListener() {
        const configHash = hash(testCase);
        const driversToInclude = {
          drivers: { [driver]: true },
        };
        return await buildLegacyNitro(nitroRootDir, `.output/test/${driver}-${configHash}`, {
          preset,
          runtimeConfig: {
            drizzle: {
              content: {
                driver,
                [driver]: runtimeDriverConfig,
              },
              users: {
                driver,
                [driver]: runtimeDriverConfig,
              },
            },
          },
          drizzle: {
            datasources: {
              content: {
                ...driversToInclude,
              },
              users: {
                ...driversToInclude,
              },
            },
          },
        });
      },
    });
  });
});

describe("nitro", { skip: true }, () => {
  setupNitroTest({
    async createListener() {
      return await buildNitro(nitroRootDir);
    },
  });
});
