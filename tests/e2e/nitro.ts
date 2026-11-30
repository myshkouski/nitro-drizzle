import { resolve } from "pathe";
import { build, copyPublicAssets, createNitro, prepare, prerender } from "nitro/builder";
import { pkgDir } from "nitro-drizzle/meta";
import type { NitroConfig } from "nitro/types";
import defu from "defu";
import { createTestHarness } from "wrangler";
import type { Listener } from "./setup-test";
import { listen } from "listhen";

export async function buildNitro(
  dir: string,
  outDir: string,
  config?: Omit<NitroConfig, "rootDir" | "output">,
): Promise<Listener> {
  const rootDir = resolve(pkgDir, dir);
  const preset = config?.preset ?? "node-listener";
  const nitro = await createNitro(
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

  await prepare(nitro);
  await copyPublicAssets(nitro);
  await prerender(nitro);
  await build(nitro);

  const serverDir = nitro.options.output.serverDir;

  if (preset.startsWith("cloudflare")) {
    const configPath = resolve(serverDir, "wrangler.json");
    const harness = createTestHarness({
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
  const { listener: serverHandler } = await import(entryPath);
  const listener = await listen(serverHandler);

  return {
    url: listener.url,
    async close() {
      await listener.close();
    },
  };
}
