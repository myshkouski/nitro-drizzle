import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { hash } from "ohash";
import type { StartedTestContainer } from "testcontainers";
import { buildNitro } from "./nitro";
import { useTestCases, type Connector } from "./test-cases";

export type Listener = {
  url: string | URL;
  close(): Promise<void>;
};

export type SetupNitroTestOptions = {
  meta?: Record<string, string>;
  createListener(): Promise<Listener>;
};

export function setupNitroTest(options: SetupNitroTestOptions) {
  let listener: Listener;

  beforeAll(async () => {
    listener = await options.createListener();
  }, 120_000);

  afterAll(async () => {
    await listener?.close();
  });

  it("should be healthy", { timeout: 30_000 }, async () => {
    const url = new URL("/api/v1/health", listener.url);
    await expect
      .poll(
        async () => {
          const res = await fetch(url);
          return res.status;
        },
        {
          timeout: 30_000,
          interval: 1_000,
        },
      )
      .toBe(200);
  });

  it("should use configured drivers", async () => {
    const url = new URL("/api/v1/meta", listener.url);
    const res = await fetch(url);
    expect(res.status).toBe(200);

    const data = await res.json();

    expect(data).toMatchObject({
      content: {
        ready: true,
        ...options.meta,
      },
      users: {
        ready: true,
        ...options.meta,
      },
    });
  });

  it("should return users", async () => {
    const url = new URL("/api/v1/users", listener.url);
    const res = await fetch(url);
    expect(res.status).toBe(200);

    const data = await res.json();
    // @ts-ignore
    expect(data.authors).toHaveLength(2);
    // @ts-ignore
    expect(data.authors[0]).toMatchObject({ id: 1, name: "John Doe", email: "john@example.com" });
    // @ts-ignore
    expect(data.authors[1]).toMatchObject({ id: 2, name: "Jane Smith", email: "jane@example.com" });
  });

  it("should return content", async () => {
    const url = new URL("/api/v1/content", listener.url);
    const res = await fetch(url);
    expect(res.status).toBe(200);
    const data = await res.json();
    // @ts-ignore
    expect(data.posts).toHaveLength(3);
    // @ts-ignore
    expect(data.posts[0]).toMatchObject({ id: 1, title: "Nuxt Icon v1" });
    // @ts-ignore
    expect(data.posts[1]).toMatchObject({ id: 2, title: "Nuxt 3.14" });
    // @ts-ignore
    expect(data.posts[2]).toMatchObject({ id: 3, title: "Nuxt 3.13" });

    // @ts-ignore
    expect(data.comments).toHaveLength(2);
    // @ts-ignore
    expect(data.comments[0]).toMatchObject({
      id: 1,
      postId: 1,
      authorId: 2,
      content: "Great first post!",
    });
    // @ts-ignore
    expect(data.comments[1]).toMatchObject({
      id: 2,
      postId: 1,
      authorId: 1,
      content: "Thanks for the comment!",
    });
  });
}

export interface TestDbContainer {
  readonly config: () => any;
}

export interface SetupDbContainerOptions {
  readonly connector?: Connector;
}

export function setupDbContainer({ connector }: SetupDbContainerOptions): TestDbContainer {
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

  return {
    config: () => runtimeDriverConfig,
  };
}

export type RunNitroTestsOptions = {
  name: string;
  dir: string;
  legacy: boolean;
  skip?: boolean;
};

export function runNitroTests(options: RunNitroTestsOptions) {
  const { name, dir, legacy, skip } = options;

  describe(name, { skip }, () => {
    const testCases = useTestCases();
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
          return await buildNitro(
            dir,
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
            legacy ? "legacy" : "next",
          );
        },
      });
    });
  });
}
