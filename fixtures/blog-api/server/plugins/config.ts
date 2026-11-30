import { definePlugin } from "nitro";

export default definePlugin((nitro) => {
  nitro.hooks.hook("drizzle:config", async (_name, driver, config) => {
    switch (driver) {
      case "sqlite":
        config.verbose = console.debug;
        break;
      case "pglite":
        config.debug = 0;
        break;
    }
  });
});
