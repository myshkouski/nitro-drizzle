import { describe } from "vitest";
import { buildLegacyNitro } from "./nitro-legacy";
import { setupDbContainer, setupNitroTest } from "./setup-test";
import { hash } from "ohash";
import { testCases } from "./test-cases";

describe("legacy nitro", async () => {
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
        return await buildLegacyNitro(
          "tests/e2e/nitro-legacy",
          `.output/test/${driver}-${configHash}`,
          {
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
          },
        );
      },
    });
  });
});
