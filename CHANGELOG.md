## v0.3.2

[compare changes](https://github.com/myshkouski/nitro-drizzle/compare/v0.3.1...v0.3.2)

### 🚀 Enhancements

- **skills:** Add four new skill lockfile entries ([af989bf](https://github.com/myshkouski/nitro-drizzle/commit/af989bf))

### 💅 Refactors

- **mysql:** Restructure connection configuration to support uri ([6cc35c3](https://github.com/myshkouski/nitro-drizzle/commit/6cc35c3))

### 📖 Documentation

- **nitro-drizzle:** Add skill documentation ([2169102](https://github.com/myshkouski/nitro-drizzle/commit/2169102))
- **agents:** Add AGENTS.md file with AI agent guidance ([efa1e4a](https://github.com/myshkouski/nitro-drizzle/commit/efa1e4a))
- **nitro-drizzle:** Format table in SKILL.md and add final newline ([6f9c9f4](https://github.com/myshkouski/nitro-drizzle/commit/6f9c9f4))

### 🏡 Chore

- **config:** Add tsdown permissions config ([1b95cb6](https://github.com/myshkouski/nitro-drizzle/commit/1b95cb6))
- **skills:** Add new skill entries to lockfile ([a79e308](https://github.com/myshkouski/nitro-drizzle/commit/a79e308))
- **workspace:** Enable tsdown skills ([bd68997](https://github.com/myshkouski/nitro-drizzle/commit/bd68997))

### ❤️ Contributors

- Alexei Myshkouski ([@myshkouski](https://github.com/myshkouski))

## v0.3.1

[compare changes](https://github.com/myshkouski/nitro-drizzle/compare/v0.3.0...v0.3.1)

### 🚀 Enhancements

- **blog-api:** Add meta endpoint for datasource introspection ([6d308a2](https://github.com/myshkouski/nitro-drizzle/commit/6d308a2))
- **blog-api:** Add cloudflare deploy config with d1 bindings ([5a543fe](https://github.com/myshkouski/nitro-drizzle/commit/5a543fe))
- **e2e:** Convert test cases to generic factory function ([a35efb0](https://github.com/myshkouski/nitro-drizzle/commit/a35efb0))
- **tests:** Add driver filtering to e2e test cases ([8e9f166](https://github.com/myshkouski/nitro-drizzle/commit/8e9f166))
- **init:** Introduce drizzle initialization flow ([6128d69](https://github.com/myshkouski/nitro-drizzle/commit/6128d69))
- **hooks:** Add drizzle initialization hook and state management ([b6da24a](https://github.com/myshkouski/nitro-drizzle/commit/b6da24a))
- Configure package.json imports for virtual module resolution ([f06236e](https://github.com/myshkouski/nitro-drizzle/commit/f06236e))

### 🩹 Fixes

- **blog-api:** Rename d1 bindings to d1_content and d1_users ([ae2f73c](https://github.com/myshkouski/nitro-drizzle/commit/ae2f73c))
- **api:** Always return 200 from health endpoint ([1fdfc8c](https://github.com/myshkouski/nitro-drizzle/commit/1fdfc8c))
- **api:** Replace manual status check with noContent handler ([5ebbb87](https://github.com/myshkouski/nitro-drizzle/commit/5ebbb87))
- **catalog:** Remove srvx dependency from package.json ([1e9067c](https://github.com/myshkouski/nitro-drizzle/commit/1e9067c))

### 💅 Refactors

- **playground:** Switch playground to fixture-based blog-api and add legacy variant ([76c3039](https://github.com/myshkouski/nitro-drizzle/commit/76c3039))
- **types:** Replace srvx module declaration with nitro/h3 ([f5432cb](https://github.com/myshkouski/nitro-drizzle/commit/f5432cb))
- **types:** Restructure type system with NitroTsConfig and rename declarations to types ([50189a4](https://github.com/myshkouski/nitro-drizzle/commit/50189a4))
- **e2e:** Extract test case definitions to separate module ([e63cf03](https://github.com/myshkouski/nitro-drizzle/commit/e63cf03))
- **e2e:** Consolidate nitro e2e test setup into shared helper ([2ee3d06](https://github.com/myshkouski/nitro-drizzle/commit/2ee3d06))
- **e2e:** Use middleware preset and handler for non-legacy variants ([3c963a3](https://github.com/myshkouski/nitro-drizzle/commit/3c963a3))
- **blog-api-legacy:** Align d1 binding names with d1_ prefix convention ([6f9f983](https://github.com/myshkouski/nitro-drizzle/commit/6f9f983))
- **plugins:** Restructure plugin files into subdirectories ([933d114](https://github.com/myshkouski/nitro-drizzle/commit/933d114))
- **types:** Extract InitHookName alias and dedupe entries ([b6b3abc](https://github.com/myshkouski/nitro-drizzle/commit/b6b3abc))
- **init:** Replace deprecated drizzle init hooks with unified callInitHook utility ([3dc87b9](https://github.com/myshkouski/nitro-drizzle/commit/3dc87b9))
- **middleware:** Replace manual initialization with useInitState utility ([0be2651](https://github.com/myshkouski/nitro-drizzle/commit/0be2651))

### 📦 Build

- **deps:** Bump db0 to v0.4.2 ([3609e6c](https://github.com/myshkouski/nitro-drizzle/commit/3609e6c))
- **deps:** Bump srvx to v1.0.8 ([42a415a](https://github.com/myshkouski/nitro-drizzle/commit/42a415a))
- **deps:** Bump oxfmt to v0.81.0 ([5c5e69c](https://github.com/myshkouski/nitro-drizzle/commit/5c5e69c))

### 🏡 Chore

- **build:** Rename build script to prepack and update ci workflow ([84e3595](https://github.com/myshkouski/nitro-drizzle/commit/84e3595))
- **scripts:** Add lint:fix script for oxlint ([64b055e](https://github.com/myshkouski/nitro-drizzle/commit/64b055e))
- **scripts:** Adjust playground command to use --dir flag ([9a936e9](https://github.com/myshkouski/nitro-drizzle/commit/9a936e9))
- **playground:** Refactor blog-api playground ([61f8d11](https://github.com/myshkouski/nitro-drizzle/commit/61f8d11))
- **blog-api:** Add .data and .wrangler to gitignore ([9516165](https://github.com/myshkouski/nitro-drizzle/commit/9516165))
- **vitest:** Upgrade test tooling to vitest v5.1.2 ([6615b36](https://github.com/myshkouski/nitro-drizzle/commit/6615b36))
- **drivers:** Remove db0 driver ([6e96595](https://github.com/myshkouski/nitro-drizzle/commit/6e96595))
- **config:** Enable typecheck in dts ([83cc132](https://github.com/myshkouski/nitro-drizzle/commit/83cc132))
- **config:** Add compatibility date for wrangler ([ef7b913](https://github.com/myshkouski/nitro-drizzle/commit/ef7b913))

### ✅ Tests

- **e2e:** Configure poll timeout and interval in health check ([a681d05](https://github.com/myshkouski/nitro-drizzle/commit/a681d05))
- **e2e:** Refactor test infrastructure and add nitro suite ([33233ab](https://github.com/myshkouski/nitro-drizzle/commit/33233ab))
- **e2e:** Move poll timeout to test descriptor options ([26829bf](https://github.com/myshkouski/nitro-drizzle/commit/26829bf))
- **e2e:** Add root dir to test harness ([af37ea0](https://github.com/myshkouski/nitro-drizzle/commit/af37ea0))
- **e2e:** Adjust health poll options and timeout for meta test ([b3f072d](https://github.com/myshkouski/nitro-drizzle/commit/b3f072d))

### ❤️ Contributors

- Alexei Myshkouski ([@myshkouski](https://github.com/myshkouski))

## v0.3.0

[compare changes](https://github.com/myshkouski/nitro-drizzle/compare/v0.3.0-beta.6...v0.3.0)

### 🚀 Enhancements

- **skills:** Add use-pnpm agent skill and lockfile ([0730a33](https://github.com/myshkouski/nitro-drizzle/commit/0730a33))

### 💅 Refactors

- **drizzle:** Restructure driver config and filter disabled connectors ([9c4a05c](https://github.com/myshkouski/nitro-drizzle/commit/9c4a05c))

### 📖 Documentation

- **readme:** Document driver activation and deactivation patterns ([956c19d](https://github.com/myshkouski/nitro-drizzle/commit/956c19d))

### 📦 Build

- Bump packageManager pnpm version to 11.24.0 ([dd82da0](https://github.com/myshkouski/nitro-drizzle/commit/dd82da0))

### 🏡 Chore

- **lint:** Configure unused vars ignore patterns in oxlintrc ([1c85d3e](https://github.com/myshkouski/nitro-drizzle/commit/1c85d3e))

### ❤️ Contributors

- Alexei Myshkouski ([@myshkouski](https://github.com/myshkouski))

## v0.3.0-beta.6

[compare changes](https://github.com/myshkouski/nitro-drizzle/compare/v0.3.0-beta.5...v0.3.0-beta.6)

### 🚀 Enhancements

- **runtime:** Refactor useDialect to callback-based API with datasource context ([1553590](https://github.com/myshkouski/nitro-drizzle/commit/1553590))

### 📦 Build

- Add minimumReleaseAgeExclude for esbuild and undici ([c3fbbb5](https://github.com/myshkouski/nitro-drizzle/commit/c3fbbb5))

### 🏡 Chore

- Rename fixture packages to scoped @nitro-drizzle namespace ([c030bd9](https://github.com/myshkouski/nitro-drizzle/commit/c030bd9))

### ❤️ Contributors

- Alexei Myshkouski ([@myshkouski](https://github.com/myshkouski))

## v0.3.0-beta.5

[compare changes](https://github.com/myshkouski/nitro-drizzle/compare/v0.3.0-beta.4...v0.3.0-beta.5)

### 🚀 Enhancements

- **fixtures:** Add package.json for blog-api-legacy api layer ([2872681](https://github.com/myshkouski/nitro-drizzle/commit/2872681))

### 🩹 Fixes

- **fixtures:** Add explicit h3 imports to blog-api-legacy api layer ([440edb7](https://github.com/myshkouski/nitro-drizzle/commit/440edb7))
- **middleware:** Add srvx import to context module ([21cf5de](https://github.com/myshkouski/nitro-drizzle/commit/21cf5de))

### 💅 Refactors

- **fixtures:** Restructure blog-api-legacy to use nitro config layers ([f32f58e](https://github.com/myshkouski/nitro-drizzle/commit/f32f58e))
- **scripts:** Replace typecheck:fixtures with typecheck and add fixture typecheck ([48941c8](https://github.com/myshkouski/nitro-drizzle/commit/48941c8))
- **fixtures/blog-api-legacy:** Move runtime and deployment config from api layer to root nitro config ([85e99a9](https://github.com/myshkouski/nitro-drizzle/commit/85e99a9))

### 📦 Build

- **deps:** Update @cloudflare/workers-types to ^5.20260722.1 ([6a1b5c8](https://github.com/myshkouski/nitro-drizzle/commit/6a1b5c8))
- **deps:** Bump dependencies and update workspace catalogs ([d1c5a11](https://github.com/myshkouski/nitro-drizzle/commit/d1c5a11))

### 🏡 Chore

- **config:** Remove lefthook and update pnpm workspace configuration ([7d318b8](https://github.com/myshkouski/nitro-drizzle/commit/7d318b8))
- **fixtures/blog-api-legacy:** Add "type": "module" and "main" entry to api layer package.json ([5a41f9b](https://github.com/myshkouski/nitro-drizzle/commit/5a41f9b))
- Update packageManager to pnpm 11.20.0 ([840842c](https://github.com/myshkouski/nitro-drizzle/commit/840842c))

### 🤖 CI

- **workflow:** Separate workspace and recursive typecheck steps ([e507baa](https://github.com/myshkouski/nitro-drizzle/commit/e507baa))

### ❤️ Contributors

- Alexei Myshkouski ([@myshkouski](https://github.com/myshkouski))

## v0.3.0-beta.4

[compare changes](https://github.com/myshkouski/nitro-drizzle/compare/v0.3.0-beta.3...v0.3.0-beta.4)

### 🚀 Enhancements

- **sqlite:** Pass target columns to onConflictDoNothing ([e481da6](https://github.com/myshkouski/nitro-drizzle/commit/e481da6))
- **fixtures:** Add dynamic driver selection and D1 database configuration ([f5b191e](https://github.com/myshkouski/nitro-drizzle/commit/f5b191e))
- **deps:** Add wrangler to workspace catalog and blog-api-legacy ([082c09a](https://github.com/myshkouski/nitro-drizzle/commit/082c09a))
- **scripts:** Add test:dev script for vitest ([7a75c19](https://github.com/myshkouski/nitro-drizzle/commit/7a75c19))
- **runtime:** Export ConfigOf type for external use ([8383312](https://github.com/myshkouski/nitro-drizzle/commit/8383312))
- **api:** Add datasource metadata endpoint and update health check ([db208c5](https://github.com/myshkouski/nitro-drizzle/commit/db208c5))
- **fixtures:** Add MySQL driver support to blog-api-legacy fixture ([93612cc](https://github.com/myshkouski/nitro-drizzle/commit/93612cc))
- **runtime:** Add useDialect utility for type-safe dialect handlers ([6a626b2](https://github.com/myshkouski/nitro-drizzle/commit/6a626b2))
- **fixtures:** Add database driver configurations to blog-api-legacy nitro config ([9f38448](https://github.com/myshkouski/nitro-drizzle/commit/9f38448))
- **fixtures:** Use absolute paths in nitro config to support config layers ([ac56bc7](https://github.com/myshkouski/nitro-drizzle/commit/ac56bc7))
- **datasources:** Support object map format for driver configuration ([28cb5e6](https://github.com/myshkouski/nitro-drizzle/commit/28cb5e6))

### 🩹 Fixes

- **migrations:** Use driver-specific migration configuration ([a3e614f](https://github.com/myshkouski/nitro-drizzle/commit/a3e614f))
- **runtime:** Correct ConfigHookArgs to use ConfigVariants type ([d0b5329](https://github.com/myshkouski/nitro-drizzle/commit/d0b5329))
- **runtime:** Validate driver support before accessing datasource ([8b45eb0](https://github.com/myshkouski/nitro-drizzle/commit/8b45eb0))
- **dialect:** Validate handler existence before invocation ([33e5b8f](https://github.com/myshkouski/nitro-drizzle/commit/33e5b8f))

### 💅 Refactors

- **types:** Simplify UnwrapVariant type using infer ([d23d192](https://github.com/myshkouski/nitro-drizzle/commit/d23d192))
- **templates:** Extract type name constants for shared imports ([0102e0f](https://github.com/myshkouski/nitro-drizzle/commit/0102e0f))
- **templates:** Adopt utility functions for type generation ([86363df](https://github.com/myshkouski/nitro-drizzle/commit/86363df))
- **types:** ⚠️  Simplify datasource type inference and resolution ([e920d5a](https://github.com/myshkouski/nitro-drizzle/commit/e920d5a))
- **runtime:** ⚠️  Use infer for variant mapping and internalize handlers ([521ee7b](https://github.com/myshkouski/nitro-drizzle/commit/521ee7b))
- **fixtures:** Remove explicit Promise<void> return types ([05a1d0a](https://github.com/myshkouski/nitro-drizzle/commit/05a1d0a))
- **runtime:** Replace indexed access with conditional inference in DriverNameMapper ([43f5d73](https://github.com/myshkouski/nitro-drizzle/commit/43f5d73))
- **migrations:** Simplify driver mapping in virtual module ([7729382](https://github.com/myshkouski/nitro-drizzle/commit/7729382))
- **tests:** Restructure legacy nitro tests for parameterized driver testing ([e7e8321](https://github.com/myshkouski/nitro-drizzle/commit/e7e8321))
- **fixtures:** Update meta endpoint to use datasource registry ([b40901c](https://github.com/myshkouski/nitro-drizzle/commit/b40901c))

### 📦 Build

- **fixtures:** Add nitropack build script to blog-api-legacy ([7eb4b29](https://github.com/myshkouski/nitro-drizzle/commit/7eb4b29))

### 🏡 Chore

- **migrations:** Remove debug logging from migration execution ([d71392c](https://github.com/myshkouski/nitro-drizzle/commit/d71392c))
- **config:** Remove debug flag from blog-api-legacy nitro config ([b343d9d](https://github.com/myshkouski/nitro-drizzle/commit/b343d9d))

### ✅ Tests

- **tests:** Use nitro.options.output.serverDir instead of hardcoded .output path ([5680408](https://github.com/myshkouski/nitro-drizzle/commit/5680408))
- **tests:** Consolidate database driver tests into blog-api test suite ([2a63b3b](https://github.com/myshkouski/nitro-drizzle/commit/2a63b3b))
- **tests:** Reorganize test structure into e2e and unit directories ([3e95d0a](https://github.com/myshkouski/nitro-drizzle/commit/3e95d0a))

#### ⚠️ Breaking Changes

- **types:** ⚠️  Simplify datasource type inference and resolution ([e920d5a](https://github.com/myshkouski/nitro-drizzle/commit/e920d5a))
- **runtime:** ⚠️  Use infer for variant mapping and internalize handlers ([521ee7b](https://github.com/myshkouski/nitro-drizzle/commit/521ee7b))

### ❤️ Contributors

- Alexei Myshkouski ([@myshkouski](https://github.com/myshkouski))

## v0.3.0-beta.3

[compare changes](https://github.com/myshkouski/nitro-drizzle/compare/v0.3.0-beta.2...v0.3.0-beta.3)

### 🚀 Enhancements

- **tests:** Allow passing custom config to legacy nitro builder ([04571ff](https://github.com/myshkouski/nitro-drizzle/commit/04571ff))
- **runtime:** Support async datasource factory functions ([1c10a3b](https://github.com/myshkouski/nitro-drizzle/commit/1c10a3b))
- **virtual:** Add initHooks option to runtime virtual module ([d2a47c3](https://github.com/myshkouski/nitro-drizzle/commit/d2a47c3))
- **module:** Auto-populate initHooks from nitro cloudflare presets ([42221ef](https://github.com/myshkouski/nitro-drizzle/commit/42221ef))
- **fixtures:** Add foreign key relation between comments and posts ([2fbc203](https://github.com/myshkouski/nitro-drizzle/commit/2fbc203))
- **fixtures:** Add cloudflare d1 bindings to legacy nitro config ([8cc9293](https://github.com/myshkouski/nitro-drizzle/commit/8cc9293))
- **db:** Scaffold multi-dialect drizzle configs and migrations ([1838092](https://github.com/myshkouski/nitro-drizzle/commit/1838092))
- **drivers:** Add dialect property to datasource and drivers ([9ef59c0](https://github.com/myshkouski/nitro-drizzle/commit/9ef59c0))
- **runtime:** Add useDialect helper to dispatch by SQL dialect ([ae1ebea](https://github.com/myshkouski/nitro-drizzle/commit/ae1ebea))
- **drivers:** ⚠️  Introduce multi-driver support with dialect-specific handlers ([bcf2720](https://github.com/myshkouski/nitro-drizzle/commit/bcf2720))

### 🩹 Fixes

- **config:** Resolve helpers module path using dialect instead of driver ([467336f](https://github.com/myshkouski/nitro-drizzle/commit/467336f))
- **context:** Support union of legacy and current ServerAssetDir types ([21d5d95](https://github.com/myshkouski/nitro-drizzle/commit/21d5d95))
- **context:** Return empty object type when no schema imports ([e916618](https://github.com/myshkouski/nitro-drizzle/commit/e916618))

### 💅 Refactors

- **d1:** Move dialect implementation into dedicated d1 folder ([8fee811](https://github.com/myshkouski/nitro-drizzle/commit/8fee811))
- **shared:** Define unified NitroHookName type for dual nitro versions ([26ad78e](https://github.com/myshkouski/nitro-drizzle/commit/26ad78e))
- **legacy:** Trigger drizzle:init via configurable runtime hooks ([e78a171](https://github.com/myshkouski/nitro-drizzle/commit/e78a171))
- **d1:** Constrain driver generic with shared Schema type ([1acbfc5](https://github.com/myshkouski/nitro-drizzle/commit/1acbfc5))
- **legacy:** Eager load comments with posts in content endpoint ([7bbf93c](https://github.com/myshkouski/nitro-drizzle/commit/7bbf93c))
- **runtime:** Use MaybePromise for provider create return ([be13ad3](https://github.com/myshkouski/nitro-drizzle/commit/be13ad3))
- **runtime:** Rename dialect types and enforce exact handler matching ([8c60970](https://github.com/myshkouski/nitro-drizzle/commit/8c60970))
- **drivers:** Use Schema type for driver generic constraint ([5c772b8](https://github.com/myshkouski/nitro-drizzle/commit/5c772b8))
- **workspace:** Migrate catalog configuration to named catalogs format ([453d2db](https://github.com/myshkouski/nitro-drizzle/commit/453d2db))

### 📦 Build

- **blog-api:** Add nitro prepare script for offline type generation ([c5f2b9b](https://github.com/myshkouski/nitro-drizzle/commit/c5f2b9b))

### 🏡 Chore

- **fixtures:** Exclude .wrangler artifacts from legacy blog-api fixture ([8d7feb0](https://github.com/myshkouski/nitro-drizzle/commit/8d7feb0))
- **module:** Import NitroHookName type from shared ([6962b33](https://github.com/myshkouski/nitro-drizzle/commit/6962b33))
- **config:** Fix github username casing in package metadata ([a16fccc](https://github.com/myshkouski/nitro-drizzle/commit/a16fccc))

### ✅ Tests

- **legacy:** Allow configurable preset in legacy nitro builder ([dacfbbf](https://github.com/myshkouski/nitro-drizzle/commit/dacfbbf))
- **drivers:** Update Datasource generic to three type parameters ([2cb4c8d](https://github.com/myshkouski/nitro-drizzle/commit/2cb4c8d))
- **fixtures:** Update blog-api config to use driver-based datasource structure ([9f6482a](https://github.com/myshkouski/nitro-drizzle/commit/9f6482a))

#### ⚠️ Breaking Changes

- **drivers:** ⚠️  Introduce multi-driver support with dialect-specific handlers ([bcf2720](https://github.com/myshkouski/nitro-drizzle/commit/bcf2720))

### ❤️ Contributors

- Alexei Myshkouski ([@myshkouski](https://github.com/myshkouski))

## v0.3.0-beta.2

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.3.0-beta.1...v0.3.0-beta.2)

### 🩹 Fixes

- **pglite:** Pass options object directly to PGlite connector ([93440b0](https://github.com/Myshkouski/nitro-drizzle/commit/93440b0))

### 💅 Refactors

- **tests:** Defer nitro listener build to beforeAll via factory ([cfe4bfe](https://github.com/Myshkouski/nitro-drizzle/commit/cfe4bfe))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.3.0-beta.1

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.3.0-beta.0...v0.3.0-beta.1)

### 🩹 Fixes

- **tests:** Suppress type errors on untyped JSON response assertions ([cc924de](https://github.com/Myshkouski/nitro-drizzle/commit/cc924de))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.3.0-beta.0

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.15...v0.3.0-beta.0)

### 🚀 Enhancements

- **nitro:** Add support for Nitro v3 alongside legacy Nitro v2 ([793e111](https://github.com/Myshkouski/nitro-drizzle/commit/793e111))

### 💅 Refactors

- **migrations:** Replace h3 createError with native Error ([deb4530](https://github.com/Myshkouski/nitro-drizzle/commit/deb4530))

### 🏡 Chore

- **internal:** Remove unused helpers ([bde2a3a](https://github.com/Myshkouski/nitro-drizzle/commit/bde2a3a))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.15

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.14...v0.2.15)

### 🤖 CI

- Install with scripts and use dev:prepare in workflow ([047e260](https://github.com/Myshkouski/nitro-drizzle/commit/047e260))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.14

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.13...v0.2.14)

### 🩹 Fixes

- **types:** Point generated declarations to nitro-drizzle/module ([c508fc9](https://github.com/Myshkouski/nitro-drizzle/commit/c508fc9))

### 💅 Refactors

- **templates:** Use script tagged template for indentation ([52b30cc](https://github.com/Myshkouski/nitro-drizzle/commit/52b30cc))

### 🤖 CI

- Update workflow to build workspace and run prepare scripts ([8afa87c](https://github.com/Myshkouski/nitro-drizzle/commit/8afa87c))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.13

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.12...v0.2.13)

### 💅 Refactors

- **config:** Add ModuleConfig type and defineModuleConfig helper ([754aa36](https://github.com/Myshkouski/nitro-drizzle/commit/754aa36))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.12

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.11...v0.2.12)

### 🚀 Enhancements

- **exports:** Introduce root entry point for the module ([767facb](https://github.com/Myshkouski/nitro-drizzle/commit/767facb))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.11

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.10...v0.2.11)

### 💅 Refactors

- **types:** Relax module options and strengthen default typing ([4fc39db](https://github.com/Myshkouski/nitro-drizzle/commit/4fc39db))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.10

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.9...v0.2.10)

### 💅 Refactors

- **resolver:** Remove unused tryResolve method ([06d261b](https://github.com/Myshkouski/nitro-drizzle/commit/06d261b))

### 🏡 Chore

- **module:** Reorganize utils and expose helper exports ([6beee97](https://github.com/Myshkouski/nitro-drizzle/commit/6beee97))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.9

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.8...v0.2.9)

### 🚀 Enhancements

- **module:** Inject nitro callbacks for context-driven setup ([dfad136](https://github.com/Myshkouski/nitro-drizzle/commit/dfad136))

### 🏡 Chore

- **tooling:** Add attw, publint and unused validation to build ([44ca535](https://github.com/Myshkouski/nitro-drizzle/commit/44ca535))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.8

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.7...v0.2.8)

### 🚀 Enhancements

- **test:** Add testcontainers setup for database driver tests ([6f1169e](https://github.com/Myshkouski/nitro-drizzle/commit/6f1169e))
- **ci:** Enable test coverage reporting in CI pipeline ([b5a8dc0](https://github.com/Myshkouski/nitro-drizzle/commit/b5a8dc0))
- **test:** Add json and lcov coverage reporters to vitest config ([c40b733](https://github.com/Myshkouski/nitro-drizzle/commit/c40b733))
- **tooling:** Add lefthook for git hooks management ([d97fa3c](https://github.com/Myshkouski/nitro-drizzle/commit/d97fa3c))

### 🩹 Fixes

- **context:** Handle missing datasource names gracefully ([c3e35f2](https://github.com/Myshkouski/nitro-drizzle/commit/c3e35f2))
- **config:** Restrict config pattern to js and ts files ([50a57b5](https://github.com/Myshkouski/nitro-drizzle/commit/50a57b5))
- **config:** Enable automatic lefthook installation ([aae82a1](https://github.com/Myshkouski/nitro-drizzle/commit/aae82a1))
- **config:** Prevent fmt:check hook from failing on unmatched patterns ([9030018](https://github.com/Myshkouski/nitro-drizzle/commit/9030018))

### 💅 Refactors

- **docs:** Simplify examples and remove legacy patterns ([7e9d787](https://github.com/Myshkouski/nitro-drizzle/commit/7e9d787))
- **config:** Replace custom config loading with c12 ([788f920](https://github.com/Myshkouski/nitro-drizzle/commit/788f920))
- **context:** Remove commented parameter from runtimeTypeDeclarations ([c0a2cc5](https://github.com/Myshkouski/nitro-drizzle/commit/c0a2cc5))

### 📖 Documentation

- Add sample project structure to README ([35abcfe](https://github.com/Myshkouski/nitro-drizzle/commit/35abcfe))
- **readme:** Add codecov badge to README ([3d9e8ce](https://github.com/Myshkouski/nitro-drizzle/commit/3d9e8ce))
- **changelog:** Clean up header formatting ([e732298](https://github.com/Myshkouski/nitro-drizzle/commit/e732298))

### 🎨 Styles

- **test:** Normalize quote style and formatting in vitest config ([d5723fa](https://github.com/Myshkouski/nitro-drizzle/commit/d5723fa))

### 🤖 CI

- Add codecov action for coverage report uploads ([8be4295](https://github.com/Myshkouski/nitro-drizzle/commit/8be4295))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.7

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.6...v0.2.7)

### 💅 Refactors

- **module:** Return plugin IDs instead of plugin names from enablePlugins ([52f1ea5](https://github.com/Myshkouski/nitro-drizzle/commit/52f1ea5))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.6

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.5...v0.2.6)

### 🩹 Fixes

- **module:** Remove redundant module type augmentation ([4b40dd5](https://github.com/Myshkouski/nitro-drizzle/commit/4b40dd5))
- **module:** Ensure plugin names include nitro-drizzle/plugins prefix ([8d1c39d](https://github.com/Myshkouski/nitro-drizzle/commit/8d1c39d))

### 💅 Refactors

- **module:** Add generic constraint to virtual module types ([24e1622](https://github.com/Myshkouski/nitro-drizzle/commit/24e1622))
- **module:** Integrate plugin enablement and clean up type system ([fd0717a](https://github.com/Myshkouski/nitro-drizzle/commit/fd0717a))
- **module:** Remove PluginName type constraint and allow direct plugin IDs ([e365a83](https://github.com/Myshkouski/nitro-drizzle/commit/e365a83))
- **virtual:** Pre-compute merged schema variables in runtime module ([ccbf4ab](https://github.com/Myshkouski/nitro-drizzle/commit/ccbf4ab))

### 🏡 Chore

- **config:** Add CHANGELOG.md to oxfmt ignore patterns ([d779d87](https://github.com/Myshkouski/nitro-drizzle/commit/d779d87))
- **context:** Remove unused genString import ([5f1c422](https://github.com/Myshkouski/nitro-drizzle/commit/5f1c422))

### 🤖 CI

- **github:** Add fmt:check step to CI workflow ([cad4bb8](https://github.com/Myshkouski/nitro-drizzle/commit/cad4bb8))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.5

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.4...v0.2.5)

### 🚀 Enhancements

- **module:** Register module type augmentations ([39fad9b](https://github.com/Myshkouski/nitro-drizzle/commit/39fad9b))

### 🩹 Fixes

- **context:** Handle empty datasources in template generation ([9a64396](https://github.com/Myshkouski/nitro-drizzle/commit/9a64396))

### 🎨 Styles

- **module:** Normalize formatting in type generation utilities ([e2ec11e](https://github.com/Myshkouski/nitro-drizzle/commit/e2ec11e))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.4

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.3...v0.2.4)

## v0.2.3

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.1...v0.2.3)

### 🩹 Fixes

- **types:** Resolve relative paths from tsconfig directory ([6f693b4](https://github.com/Myshkouski/nitro-drizzle/commit/6f693b4))

### 🏡 Chore

- **release:** V0.2.2 ([d576b4a](https://github.com/Myshkouski/nitro-drizzle/commit/d576b4a))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.2

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.1...v0.2.2)

### 🩹 Fixes

- **types:** Resolve relative paths from tsconfig directory ([6f693b4](https://github.com/Myshkouski/nitro-drizzle/commit/6f693b4))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.1

[compare changes](https://github.com/Myshkouski/nitro-drizzle/compare/v0.2.0...v0.2.1)

### 🏡 Chore

- **release:** V0.2.0 ([63f80ab](https://github.com/Myshkouski/nitro-drizzle/commit/63f80ab))
- **release:** Add --release flag to changelogen script ([fd38f0a](https://github.com/Myshkouski/nitro-drizzle/commit/fd38f0a))

### 🤖 CI

- **actions:** Add publish job for npm with OIDC provenance ([8f20b7c](https://github.com/Myshkouski/nitro-drizzle/commit/8f20b7c))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## v0.2.0


### 🚀 Enhancements

- Initial implementation of nitro-drizzle ([8b9f6fe](https://github.com/Myshkouski/nitro-drizzle/commit/8b9f6fe))
- ⚠️  Refactor context and migration systems, add blog-api fixture ([efe570d](https://github.com/Myshkouski/nitro-drizzle/commit/efe570d))

### 📖 Documentation

- Add changelog for v0.1.0 release ([94a092a](https://github.com/Myshkouski/nitro-drizzle/commit/94a092a))
- Add changelog entry for v0.1.0 release ([5787cf3](https://github.com/Myshkouski/nitro-drizzle/commit/5787cf3))
- **changelog:** Update changelog with recent entries ([cc6c6a2](https://github.com/Myshkouski/nitro-drizzle/commit/cc6c6a2))

### 🏡 Chore

- Initial commit ([76a2d80](https://github.com/Myshkouski/nitro-drizzle/commit/76a2d80))
- **playground:** Remove prepare script ([48ce895](https://github.com/Myshkouski/nitro-drizzle/commit/48ce895))

### ✅ Tests

- Update usePrimaryColumns import to public API path ([2b4e391](https://github.com/Myshkouski/nitro-drizzle/commit/2b4e391))

### 🤖 CI

- **actions:** Update github actions to latest major versions ([d478d2f](https://github.com/Myshkouski/nitro-drizzle/commit/d478d2f))
- **actions:** Remove explicit pnpm version pin ([997a110](https://github.com/Myshkouski/nitro-drizzle/commit/997a110))
- **actions:** Add build step to CI workflow ([f8ee2ba](https://github.com/Myshkouski/nitro-drizzle/commit/f8ee2ba))

#### ⚠️ Breaking Changes

- ⚠️  Refactor context and migration systems, add blog-api fixture ([efe570d](https://github.com/Myshkouski/nitro-drizzle/commit/efe570d))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))

## ...main

### 🚀 Enhancements

- Initial implementation of nitro-drizzle ([8b9f6fe](https://github.com/Myshkouski/nitro-drizzle/commit/8b9f6fe))

### 📖 Documentation

- Add changelog for v0.1.0 release ([94a092a](https://github.com/Myshkouski/nitro-drizzle/commit/94a092a))
- Add changelog entry for v0.1.0 release ([5787cf3](https://github.com/Myshkouski/nitro-drizzle/commit/5787cf3))

### 🏡 Chore

- Initial commit ([76a2d80](https://github.com/Myshkouski/nitro-drizzle/commit/76a2d80))

### 🤖 CI

- **actions:** Update github actions to latest major versions ([d478d2f](https://github.com/Myshkouski/nitro-drizzle/commit/d478d2f))

### ❤️ Contributors

- Alexei Myshkouski ([@Myshkouski](https://github.com/Myshkouski))
