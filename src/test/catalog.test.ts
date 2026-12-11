import { describe, it, expect } from "vitest";
import { products, featuredProducts, getProduct } from "@/lib/products";

describe("PURETÉ catalog", () => {
  it("keeps the peeling-oil URL and requested homepage featured products", () => {
    expect(getProduct("exfoliating-peeling-oil")?.name).toBe("Extra Exfoliating Peeling Oil");
    expect(featuredProducts.map((p) => p.name)).toEqual([
      "Extra Exfoliating Peeling Oil",
      "Night Repair Facial Oil",
      "Strong Dark Knuckle Serum",
    ]);
  });
  it("uses all 28 local originals in filename order with 01 covers", () => {
    expect(products.map((p) => p.images.length)).toEqual([3, 5, 3, 5, 3, 3, 3, 3]);
    const photos = products.flatMap((p) => p.images.map((image) => image.src));
    expect(new Set(photos).size).toBe(28);
    for (const product of products) {
      expect(product.image).toBe(product.images[0]?.src);
      expect(product.image).toMatch(/-01-(bottle|jar)\.webp$/);
      expect(product.images.map((image) => image.src)).toEqual(
        product.images.map((image) => image.src).sort(),
      );
    }
  });
  it("separates supplements from face and body and retains supplied packaging facts", () => {
    expect(products.filter((p) => p.category === "face")).toHaveLength(4);
    expect(products.filter((p) => p.category === "body")).toHaveLength(3);
    expect(products.filter((p) => p.category === "supplement").map((p) => p.name)).toEqual([
      "Glutathione Gummies",
    ]);
    expect(products.map((p) => p.size)).toEqual([
      "8 fl oz / 236 mL",
      "4 fl oz",
      "4 fl oz",
      "4 fl oz",
      "250 g",
      "50 g",
      "50 g",
      "60 gummies",
    ]);
    expect(getProduct("night-repair-facial-oil")?.ingredients).toBe("Blue tansy + retinol");
    expect(getProduct("baobab-body-oil")?.ingredients).toBe("Vitamin E + hyaluronic acid");
    expect(getProduct("glutathione-gummies")?.description).toBe("Dietary supplement");
  });
  it("contains all 8 planned products with unique slugs", () => {
    expect(products.map((p) => p.name).sort()).toEqual(
      [
        "Extra Exfoliating Peeling Oil",
        "Night Repair Facial Oil",
        "Baobab Body Oil",
        "Strong Dark Knuckle Serum",
        "Blue Nila Face Scrub",
        "Radiant Day Cream",
        "Night Renewal Cream",
        "Glutathione Gummies",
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
