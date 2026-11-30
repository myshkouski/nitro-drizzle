import { runNitroTests } from "./setup-test";

runNitroTests({
  name: "nitro",
  dir: "tests/e2e/nitro",
  legacy: false,
});
