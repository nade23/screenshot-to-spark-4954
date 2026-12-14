import { describe, it, expect } from "vitest";
import { getRouter } from "@/router";
import { isSitemapRouteIncluded, sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("Public sitemap", () => {
  it("includes public pages and excludes the private inbox", () => {
    const router = getRouter();
    const paths = sitemapStaticPaths(router);
    expect(paths).toContain("/");
    expect(paths).toContain("/shop");
    expect(paths).toContain("/returns");
    expect(paths).toContain("/vitiligo");
    expect(paths).not.toContain("/inbox");
    expect(isSitemapRouteIncluded(router.routesById["/shop/$slug"])).toBe(true);
  });
  it("omits lastmod without authoritative page timestamps", () => {
    const xml = sitemapXML("https://screenshot-to-spark-4954.lovable.app", [{ path: "/" }]);
    expect(xml).not.toContain("<lastmod>");
    expect(xml).toContain("<loc>https://screenshot-to-spark-4954.lovable.app/</loc>");
  });
});