import { resolve } from "pathe";
import { listen } from "listhen";
import { pkgDir } from "nitro-drizzle/meta";
import { createTestHarness } from "wrangler";
import type { NitroConfig } from "nitro/types";
import type { Listener } from "./setup-test";
import { defu } from "defu";

export type NitroVariant = "next" | "legacy";

interface NitroRuntime {
  createNitro(config: unknown): Promise<{
    options: { output: { serverDir: string } };
  }>;
  prepare(nitro: unknown): Promise<void>;
  copyPublicAssets(nitro: unknown): Promise<void>;
  prerender(nitro: unknown): Promise<void>;
  build(nitro: unknown): Promise<void>;
}

export async function buildNitro(
  dir: string,
  outDir: string,
  config?: Omit<NitroConfig, "rootDir" | "output">,
  variant: NitroVariant = "next",
): Promise<Listener> {
  const rootDir = resolve(pkgDir, dir);
  const preset = config?.preset ?? (variant === "legacy" ? "node-listener" : "node-middleware");

  const nitro = (variant === "legacy"
    ? await import("nitropack")
    : await import("nitro/builder")) as unknown as NitroRuntime;

  const instance = await nitro.createNitro(
    defu(
      {
        rootDir,
        output: {
          dir: resolve(pkgDir, dir, outDir),
        },
        preset,
      },
      config,
    ),
  );

  await nitro.prepare(instance);
  await nitro.copyPublicAssets(instance);
  await nitro.prerender(instance);
  await nitro.build(instance);

  const serverDir = instance.options.output.serverDir;

  if (preset.startsWith("cloudflare")) {
    const configPath = resolve(serverDir, "wrangler.json");
    const harness = createTestHarness({
      root: rootDir,
      workers: [{ configPath }],
    });
    const listener = await harness.listen();
    return {
      url: listener.url,
      async close() {
        await harness.close();
      },
    };
  }

  const entryPath = resolve(serverDir, "index.mjs");
  const entry = await import(entryPath);

  const listener = await listen(variant === "legacy" ? entry.listener : entry.middleware);

  return {
    url: listener.url,
    async close() {
      await listener.close();
    },
  };
}
