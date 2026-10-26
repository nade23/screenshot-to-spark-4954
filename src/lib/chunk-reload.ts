// Recovers from stale code chunks (e.g. Safari "Importing a module script failed")
// by reloading the page once per URL. A sessionStorage guard prevents reload loops.
const KEY = "purete:chunk-reload";
const PATTERN =
  /Importing a module script failed|Failed to fetch dynamically imported module|error loading dynamically imported module|Loading chunk .* failed|Unable to preload CSS/i;

export function isChunkLoadError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? "");
  return PATTERN.test(msg);
}

export function reloadOnceForChunkError(): boolean {
  if (typeof window === "undefined") return false;
  const url = window.location.pathname + window.location.search;
  try {
    if (sessionStorage.getItem(KEY) === url) return false;
    sessionStorage.setItem(KEY, url);
  } catch {
    /* storage unavailable: still try once */
  }
  window.location.reload();
  return true;
}

export const chunkReloadScript = `(function(){var K="${KEY}",P=${PATTERN.toString()};function go(){try{var u=location.pathname+location.search;if(sessionStorage.getItem(K)===u)return;sessionStorage.setItem(K,u)}catch(e){}location.reload()}window.addEventListener("vite:preloadError",function(e){e.preventDefault&&e.preventDefault();go()});window.addEventListener("unhandledrejection",function(e){var m=e.reason&&e.reason.message||String(e.reason||"");if(P.test(m))go()});window.addEventListener("error",function(e){if(P.test(e.message||""))go()});window.addEventListener("load",function(){setTimeout(function(){try{sessionStorage.removeItem(K)}catch(e){}},10000)})})();`;
