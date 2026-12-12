import { createServerFn } from "@tanstack/react-start";

// The measurement ID is stored as a project secret. It is read inside the
// handler (env is injected per request on the Worker) and returned as a plain
// string so the browser can load gtag.js. A GA measurement ID is public by
// design — it appears in the tracker URL on every page — so returning it to
// the client exposes nothing private.
export const getAnalyticsMeasurementId = createServerFn({ method: "GET" }).handler(
  async () => {
    const id = process.env["GOOGLE_ANALYTICS_MEASUREMENT_ID"];
    return typeof id === "string" && id.trim() ? id.trim() : "";
  },
);
