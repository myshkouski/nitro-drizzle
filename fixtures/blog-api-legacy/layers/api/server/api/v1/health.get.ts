import { defineEventHandler, sendNoContent } from "h3";

// Responds when server ready to accept requests.
// Use /api/v1/meta endpoint to check datasource status.
export default defineEventHandler((event) => {
  sendNoContent(event, 200);
});
