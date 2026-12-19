import { describe, it, expect } from "vitest";
import { getRouter } from "@/router";
import { isSitemapRouteIncluded, sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { SITE_ORIGIN, pageURL, websiteSchema } from "@/lib/seo";
import { products } from "@/lib/products";
import { readFileSync } from "node:fs";

describe("Public sitemap", () => {
  it("includes public pages and excludes the private inbox", () => {
    const router = getRouter();
    const paths = sitemapStaticPaths(router);
    expect(paths).toContain("/");
    expect(paths).toContain("/shop");
    expect(paths).toContain("/returns");
    expect(paths).toContain("/vitiligo");
    expect(paths).toContain("/journal");
    expect(paths).toContain("/journal/what-is-body-peeling-oil");
    expect(paths).toContain("/journal/body-peeling-oil-vs-body-scrub");
    expect(paths).toContain("/journal/before-using-exfoliating-body-oil");
    expect(paths).toContain("/journal/salicylic-acid-in-body-care");
    expect(paths).toContain("/journal/body-care-for-even-looking-skin");
    expect(paths).not.toContain("/inbox");
    expect(isSitemapRouteIncluded(router.routesById["/shop/$slug"])).toBe(true);
  });
  it("omits lastmod without authoritative page timestamps", () => {
    const xml = sitemapXML(SITE_ORIGIN, [{ path: "/" }]);
    expect(xml).not.toContain("<lastmod>");
    expect(xml).toContain("<loc>https://pureteskin.com/</loc>");
  });
  it("uses the production domain for sitemap, canonical and structured-data URLs", () => {
    expect(SITE_ORIGIN).toBe("https://pureteskin.com");
    expect(websiteSchema.url).toBe("https://pureteskin.com");
    expect(pageURL("/shop")).toBe("https://pureteskin.com/shop");
    const xml = sitemapXML(SITE_ORIGIN, products.map((product) => ({ path: `/shop/${product.slug}` })));
    expect(xml.match(/<loc>https:\/\/pureteskin\.com\/shop\//g)).toHaveLength(15);
    expect(xml).not.toContain("lovable.app");
    expect(readFileSync("src/routes/sitemap[.]xml.ts", "utf8")).not.toContain("lovable.app");
  });
  it("points crawlers at the production sitemap", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots).toContain("Sitemap: https://pureteskin.com/sitemap.xml");
    expect(robots).not.toMatch(/^Disallow: \/$/m);
  });
});