import { describe, it, expect } from "vitest";
import { products, featuredProducts, getProduct } from "@/lib/products";

describe("PURETÉ catalog", () => {
  it("keeps the peeling-oil URL and requested homepage featured products", () => {
    expect(getProduct("exfoliating-peeling-oil")?.name).toBe("Extra Exfoliating Peeling Oil");
    expect(featuredProducts.map((p) => p.name)).toEqual([
      "Blue Nila Face Scrub",
      "Night Repair Facial Oil",
      "Night Renewal Cream",
    ]);
  });
  it("uses all 44 local originals, with matching covers and the rest in filename order", () => {
    expect(products.map((p) => p.images.length)).toEqual([3, 5, 3, 5, 3, 3, 3, 3, 3, 3, 3, 3, 4]);
    const photos = products.flatMap((p) => p.images.map((image) => image.src));
    expect(new Set(photos).size).toBe(44);
    const covers: Record<string, string> = {
      "night-repair-facial-oil": "-04-vanity.webp",
      "strong-dark-knuckle-serum": "-04-sunlight.webp",
      "body-lotion": "-01-vanity.webp",
    };
    for (const product of products.filter((p) => p.images.length > 0)) {
      expect(product.image).toBe(product.images[0]?.src);
      const cover = covers[product.slug];
      if (cover) expect(product.image.endsWith(cover)).toBe(true);
      else expect(product.image).toMatch(/-01-(bottle|jar|tube)\.webp$/);
      const rest = product.images.slice(1).map((image) => image.src);
      expect(rest).toEqual([...rest].sort());
    }
  });
  it("separates supplements from face and body and retains supplied packaging facts", () => {
    expect(products.filter((p) => p.category === "face")).toHaveLength(7);
    expect(products.filter((p) => p.category === "body")).toHaveLength(5);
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
      "8 fl oz / 237 mL",
      "6.76 fl oz / 200 mL",
      "3 fl oz / 90 mL",
      "100 mL",
      "8 fl oz / 236 mL",
    ]);
    expect(getProduct("night-repair-facial-oil")?.ingredients).toBe("Blue tansy + retinol");
    expect(getProduct("baobab-body-oil")?.ingredients).toBe("Vitamin E + hyaluronic acid");
    expect(getProduct("glutathione-gummies")?.description).toBe("Dietary supplement");
  });
  it("contains the thirteen catalog products with unique slugs", () => {
    expect(products.map((p) => p.name).sort()).toEqual(
      [
        "Extra Exfoliating Peeling Oil",
        "Night Repair Facial Oil",
        "Baobab Body Oil",
        "Strong Dark Knuckle Serum",
        "Blue Nila Face Scrub",
        "Glutathione Face Toner",
        "Glow Sunscreen SPF 50",
        "Radiant Day Cream",
        "Night Renewal Cream",
        "Glutathione Gummies",
        "Papaya Glutathione Brightening Foam Body Wash",
        "Radiance Booster Serum",
        "Brightening Body Lotion",
      ].sort(),
    );
    expect(new Set(products.map((p) => p.slug)).size).toBe(13);
  });

  it("shows the three body wash photos and preserves pending product details", () => {
    const product = getProduct("papaya-glutathione-brightening-foam-body-wash");
    expect(product?.images.map((photo) => photo.src)).toEqual([
      "/products/purete-papaya-glutathione-brightening-foam-body-wash-01-bottle.webp",
      "/products/purete-papaya-glutathione-brightening-foam-body-wash-02-application.webp",
      "/products/purete-papaya-glutathione-brightening-foam-body-wash-03-papaya.webp",
    ]);
    expect(product?.image).toBe(product?.images[0]?.src);
    expect(product?.size).toBe("8 fl oz / 237 mL");
    expect(product?.price).toBe("$25.99");
    expect(product?.ingredients).toBeNull();
    expect(product?.description).toBeNull();
    expect(product?.available).toBe(false);
  });
  it("preserves prelaunch availability even with approved prices", () => {
    for (const p of products) {
      expect(p.comingSoon).toBe(true);
      expect(p.available).toBe(false);
    }
  });
  it.each([
    ["exfoliating-peeling-oil", "$78.99"],
    ["night-repair-facial-oil", "$75.99"],
    ["baobab-body-oil", "$65.99"],
    ["strong-dark-knuckle-serum", "$55.99"],
    ["blue-nila-face-scrub", "$39.99"],
    ["radiant-day-cream", "$45.99"],
    ["night-renewal-cream", "$45.99"],
    ["glutathione-gummies", "$79.99"],
    ["papaya-glutathione-brightening-foam-body-wash", "$25.99"],
  ])("uses the owner's approved price for %s", (slug, price) => {
    expect(getProduct(slug)?.price).toBe(price);
  });
});
