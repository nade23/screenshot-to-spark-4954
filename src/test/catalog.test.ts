import { describe, it, expect } from "vitest";
import { products } from "@/lib/products";

describe("PURETÉ catalog", () => {
  it("contains all 8 planned products with unique slugs", () => {
    expect(products.map((p) => p.name).sort()).toEqual(
      [
        "Balancing Facial Toner",
        "Brightening Body Wash",
        "Dark Spot Correcting Hand & Body Serum",
        "Even Tone Complex Cream",
        "Exfoliating Peeling Oil",
        "Hydrating Radiance Facial Mist",
        "Radiance Body Lotion",
        "Renewal Night Cream",
      ].sort(),
    );
    expect(new Set(products.map((p) => p.slug)).size).toBe(8);
  });

  it("products without a price are coming soon and not purchasable", () => {
    for (const p of products.filter((x) => !x.price)) {
      expect(p.comingSoon).toBe(true);
      expect(p.available).toBe(false);
    }
  });
});
