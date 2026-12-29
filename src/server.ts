import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Shopify feed links use /products/ while our storefront uses /shop/.
// Match only verified pages so product photos and unknown paths still pass through.
const feedPaths = new Map<string, string>([
  ["/products/extra-exfoliated-peeling-oil-xxl", "/shop/exfoliating-peeling-oil"],
  ["/products/vitamin-e-hyraluronic-acid", "/shop/baobab-body-oil"],
  ["/products/night-repair-facial-oil-with-blue-tansy", "/shop/night-repair-facial-oil"],
  ["/products/even-tone-underarm-body-cream", "/shop/even-tone-underarm-body-cream"],
  ["/products/strong-dark-knuckle-serum", "/shop/strong-dark-knuckle-serum"],
  ["/products/radiance-booster-serum", "/shop/radiance-booster-serum"],
  ["/products/turmeric-kojic-acid-cleansing-pads", "/shop/turmeric-kojic-acid-cleansing-pads"],
]);

function redirectFeedLink(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return undefined;
  const url = new URL(request.url);
  const path = feedPaths.get(url.pathname.replace(/\/$/, ""));
  if (path) return new Response(null, { status: 301, headers: { Location: path + url.search } });
  return undefined;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const redirect = redirectFeedLink(request);
      if (redirect) return redirect;
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
