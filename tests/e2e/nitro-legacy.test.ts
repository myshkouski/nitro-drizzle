import { runNitroTests } from "./setup-test";

runNitroTests({
  name: "legacy nitro",
  dir: "tests/e2e/nitro-legacy",
  legacy: true,
});
