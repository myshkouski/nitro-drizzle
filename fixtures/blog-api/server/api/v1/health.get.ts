import { defineHandler } from "nitro";
import { noContent } from "nitro/h3";

// Responds when server ready to accept requests.
// Use /api/v1/meta endpoint to check datasource status.
export default defineHandler(() => {
  return noContent(200);
});
