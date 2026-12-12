// Browser-side Google Analytics (gtag.js) wiring.
// The measurement ID is supplied at runtime by a server function and is never
// hardcoded here, so no credential lives in the bundle or in a committed file.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let started = false;

// Product pages record their view the moment they mount, which is usually
// before the measurement ID has arrived, so events are held until gtag starts.
const pending: Array<[string, Record<string, unknown>]> = [];
const MAX_PENDING = 20;

/**
 * Installs the gtag.js snippet and loads the library once.
 * Page views are handled by gtag's `config` call plus GA4 enhanced measurement,
 * so route changes must not send an extra `page_view`.
 */
export function initGtag(measurementId: string): void {
  if (started || typeof window === "undefined") return;
  const id = measurementId.trim();
  if (!id) return;
  started = true;

  const dataLayer = (window.dataLayer = window.dataLayer || []);

  function gtag(..._args: unknown[]) {
    // gtag.js expects the Arguments object, exactly as in Google's snippet.
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  }

  window.gtag = gtag;
  gtag("set", "developer_id.dZjgwMW", true);
  gtag("js", new Date());
  gtag("config", id);

  for (const [event, params] of pending.splice(0, pending.length)) {
    gtag("event", event, params);
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/** Sends a named event, or holds it until gtag has started. */
export function track(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  if (!started) {
    if (pending.length < MAX_PENDING) pending.push([event, params]);
    return;
  }
  const gtag = window.gtag;
  if (typeof gtag !== "function") return;
  gtag("event", event, params);
}
