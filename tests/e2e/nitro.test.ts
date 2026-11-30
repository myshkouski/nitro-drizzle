import { describe } from "vitest";
import { setupDbContainer, setupNitroTest } from "./setup-test";
import { buildNitro } from "./nitro";
import { hash } from "ohash";
import { testCases } from "./test-cases";

describe("nitro", { skip: true }, () => {
  describe.each(testCases)("driver: $driver", (testCase) => {
    const { driver, preset, connector, meta } = testCase;

    const testDbContainer = setupDbContainer({ connector });

    setupNitroTest({
      meta,
      async createListener() {
        const configHash = hash(testCase);
        const driversToInclude = {
          drivers: { [driver]: true },
        };
        const driverConfig = testDbContainer.config();
        return await buildNitro("tests/e2e/nitro", `.output/test/${driver}-${configHash}`, {
          preset,
          runtimeConfig: {
            drizzle: {
              content: {
                driver,
                [driver]: driverConfig,
              },
              users: {
                driver,
                [driver]: driverConfig,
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
