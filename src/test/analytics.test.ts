import { beforeEach, describe, expect, it, vi } from "vitest";

// Each entry in window.dataLayer is the Arguments object pushed by the gtag
// snippet, so it is array-like rather than a real array.
function pushedCalls(): unknown[][] {
  return (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));
}

async function loadAnalytics() {
  vi.resetModules();
  return import("@/lib/analytics");
}

function gtagScripts() {
  return document.head.querySelectorAll("script[src*='googletagmanager.com/gtag/js']");
}

describe("Google Analytics wiring", () => {
  beforeEach(() => {
    delete window.dataLayer;
    delete window.gtag;
    gtagScripts().forEach((node) => node.remove());
  });

  it("loads the gtag library with the measurement ID and registers a config", async () => {
    const { initGtag } = await loadAnalytics();
    initGtag("G-TEST123");

    expect(gtagScripts().item(0)?.getAttribute("src")).toContain("id=G-TEST123");
    expect(
      pushedCalls().some((call) => call[0] === "config" && call[1] === "G-TEST123"),
    ).toBe(true);
  });

  it("does nothing when no measurement ID is configured", async () => {
    const { initGtag } = await loadAnalytics();
    initGtag("   ");

    expect(window.dataLayer).toBeUndefined();
    expect(window.gtag).toBeUndefined();
    expect(gtagScripts().length).toBe(0);
  });

  it("holds events until gtag has started, then sends them", async () => {
    const { track, initGtag } = await loadAnalytics();

    // A product page records its view before the measurement ID has arrived.
    track("view_item", { item_name: "Blue Nila Face Scrub", item_id: "blue-nila-face-scrub" });
    expect(window.dataLayer ?? []).toHaveLength(0);

    initGtag("G-TEST123");

    const calls = pushedCalls();
    expect(calls.some((call) => call[0] === "config" && call[1] === "G-TEST123")).toBe(true);
    const view = calls.find((call) => call[0] === "event" && call[1] === "view_item");
    expect(view).toBeDefined();
    expect((view?.[2] as Record<string, unknown>)["item_id"]).toBe("blue-nila-face-scrub");
  });

  it("sends events straight to gtag once it has started", async () => {
    const { track, initGtag } = await loadAnalytics();
    initGtag("G-TEST123");
    track("search", { search_term: "oil" });

    expect(
      pushedCalls().some(
        (call) =>
          call[0] === "event" &&
          call[1] === "search" &&
          (call[2] as Record<string, unknown>)["search_term"] === "oil",
      ),
    ).toBe(true);
  });

  it("starts once and ignores a second measurement ID", async () => {
    const { initGtag } = await loadAnalytics();
    initGtag("G-TEST123");
    initGtag("G-OTHER456");

    expect(gtagScripts().length).toBe(1);
    expect(
      pushedCalls().some((call) => call[0] === "config" && call[1] === "G-OTHER456"),
    ).toBe(false);
  });
});
