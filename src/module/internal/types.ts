import type {
  Nitro as LegacyNitro,
  NitroOptions as LegacyNitroOptions,
  VirtualModule,
} from "nitropack/types";
import type { Nitro, NitroOptions } from "nitro/types";
import { dirname, join, resolve } from "pathe";
import { relativeWithDot } from "./path";
import { writeFile } from "./fs";
import type { VirtualModules } from "nitro-drizzle/shared";
import { isLegacy } from "../utils/nitro";

/**
 * A TypeScript config object with the fields this module mutates.
 *
 * Compatible with both the legacy `nitro.types.tsConfig` shape and the
 * Nitro v3 `nitro.options.typescript.tsConfig` (`Partial<TSConfig>`).
 */
export type NitroTsConfig = Exclude<
  (NitroOptions | LegacyNitroOptions)["typescript"]["tsConfig"],
  undefined
>;

export async function extendNitroTsConfig(
  nitro: Nitro | LegacyNitro,
  tsConfig: NitroTsConfig,
  augmentations: VirtualModules<`${string}.d.ts`>,
  declarations: Record<string, VirtualModules<`${string}.d.ts`>>,
) {
  await addAugmentations(nitro, tsConfig, augmentations);
  await addDeclarations(nitro, tsConfig, declarations);
}

/**
 * Adds paths to the tsconfig include array.
 * @param tsConfig - The TypeScript config to augment
 * @param paths - The paths to add
 */
export function addTsConfigInclude(tsConfig: NitroTsConfig, paths: readonly string[]) {
  tsConfig.include ||= [];
  tsConfig.include.push(...paths);
}

/**
 * Writes type declaration files and adds them to the tsconfig include.
 * @param nitro - The Nitro instance
 * @param tsConfig - The TypeScript config to augment
 * @param augmentations - The virtual modules containing type declarations
 */
export async function addAugmentations(
  nitro: Nitro | LegacyNitro,
  tsConfig: NitroTsConfig,
  augmentations: VirtualModules<`${string}.d.ts`>,
) {
  const paths = await writeTypeFiles(nitro, augmentations);
  addTsConfigInclude(tsConfig, paths);
}

/**
 * Adds type declaration path mappings to the tsconfig compiler options.
 * @param nitro - The Nitro instance
 * @param tsConfig - The TypeScript config to augment
 * @param declarations - The virtual modules to write as type declarations
 */
export async function addDeclarations(
  nitro: Nitro | LegacyNitro,
  tsConfig: NitroTsConfig,
  declarations: Record<string, VirtualModules<`${string}.d.ts`>>,
) {
  tsConfig.compilerOptions ||= {};
  tsConfig.compilerOptions.paths ||= {};

  for (const alias in declarations) {
    const paths = await writeTypeFiles(nitro, declarations[alias]);

    tsConfig.compilerOptions.paths[alias] = paths.map((path) => path.replace(/\.d\.ts$/, ""));
  }
}

function getTypesDir(nitroOptions: NitroOptions | LegacyNitroOptions) {
  return join(nitroOptions.buildDir, "types");
}

function getTsConfigDir(nitro: Nitro | LegacyNitro) {
  const tsConfigPath = resolve(
    isLegacy(nitro) ? nitro.options.buildDir : getTypesDir(nitro.options),
    (isLegacy(nitro) ? nitro.options.typescript.tsconfigPath : void 0) || "tsconfig.json",
  );
  const tsconfigDir = dirname(tsConfigPath);
  return tsconfigDir;
}

async function writeTypeFiles(nitro: Nitro | LegacyNitro, modules: VirtualModules) {
  const paths: string[] = [];
  const typesDir = getTypesDir(nitro.options);
  const tsConfigDir = getTsConfigDir(nitro);
  for (const filename in modules) {
    const typesFilename = join(typesDir, filename);
    await writeFile(typesFilename, await getContent(modules[filename]));
    const relativeFilename = relativeWithDot(tsConfigDir, typesFilename);
    paths.push(relativeFilename);
  }
  return paths;
}

async function getContent(module: VirtualModule) {
  return "string" == typeof module ? module : await module();
}
