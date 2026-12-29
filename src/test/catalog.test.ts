import { describe, it, expect } from "vitest";
import { canAddToBag, products, homepageProducts, featuredProducts, shoppablePhotoProducts, getProduct, kits } from "@/lib/products";
import { SHOW_KIT_COLLECTIONS } from "@/lib/storefront";

describe("PURETÉ catalog", () => {
  it("displays every homepage product in the owner's requested order using shared records", () => {
    expect(homepageProducts.map((p) => p.name)).toEqual([
      "Extra Exfoliating Peeling Oil",
      "Papaya Glutathione Brightening Foam Body Wash",
      "Strong Dark Knuckle Serum",
      "Brightening Body Lotion",
      "Radiance Booster Serum",
      "Glow Sunscreen SPF 50",
      "Glutathione Face Toner",
      "Glutathione Gummies",
      "Radiant Day Cream",
      "Night Renewal Cream",
      "Baobab Body Oil",
      "Night Repair Facial Oil",
      "Blue Nila Face Scrub",
      "Even Tone Underarm & Body Cream",
      "Turmeric & Kojic Acid Cleansing Pads",
      "PURETÉ Botanical Elixir",
    ]);
    expect(new Set(homepageProducts).size).toBe(products.length);
    for (const product of homepageProducts) expect(product).toBe(getProduct(product.slug));
  });
  it("keeps the peeling-oil URL and requested homepage featured products", () => {
    expect(getProduct("exfoliating-peeling-oil")?.name).toBe("Extra Exfoliating Peeling Oil");
    expect(featuredProducts.map((p) => p.name)).toEqual([
      "Blue Nila Face Scrub",
      "Night Repair Facial Oil",
      "Night Renewal Cream",
    ]);
  });
  it("links the dotted homepage photo to the owner's three chosen products", () => {
    expect(shoppablePhotoProducts.map((p) => p.name)).toEqual([
      "Papaya Glutathione Brightening Foam Body Wash",
      "Glutathione Face Toner",
      "Turmeric & Kojic Acid Cleansing Pads",
    ]);
    for (const product of shoppablePhotoProducts) expect(product).toBe(getProduct(product.slug));
  });
  it("uses the owner's three champagne Peeling Oil photographs in the supplied order", () => {
    expect(getProduct("exfoliating-peeling-oil")?.images.map((image) => image.src)).toEqual([
      "/products/purete-extra-exfoliating-peeling-oil-01-bottle-champagne.webp",
      "/products/purete-extra-exfoliating-peeling-oil-02-lifestyle-champagne.webp",
      "/products/purete-extra-exfoliating-peeling-oil-03-texture-champagne.webp",
    ]);
  });
  it("uses all 52 owner-approved local originals, with matching covers and the rest in filename order", () => {
    expect(products.map((p) => p.images.length)).toEqual([3, 5, 3, 5, 3, 3, 3, 3, 3, 3, 3, 3, 4, 3, 4, 1]);
    const photos = products.flatMap((p) => p.images.map((image) => image.src));
    expect(new Set(photos).size).toBe(52);
    const covers: Record<string, string> = {
      "exfoliating-peeling-oil": "-01-bottle-champagne.webp",
      "night-repair-facial-oil": "-04-vanity.webp",
      "strong-dark-knuckle-serum": "-04-sunlight.webp",
      "body-lotion": "-01-vanity.webp",
    };
    for (const product of products.filter((p) => p.images.length > 0)) {
      expect(product.image).toBe(product.images[0]?.src);
      const cover = covers[product.slug];
      if (cover) expect(product.image.endsWith(cover)).toBe(true);
      else if (product.slug === "purete-botanical-elixir") expect(product.image).toBe("/purete-elixir.png");
      else expect(product.image).toMatch(/-01-(bottle|jar|tube)\.webp$/);
      const rest = product.images.slice(1).map((image) => image.src);
      expect(rest).toEqual([...rest].sort());
    }
  });
  it("separates supplements from face and body and retains supplied packaging facts", () => {
    expect(products.filter((p) => p.category === "face")).toHaveLength(8);
    expect(products.filter((p) => p.category === "body")).toHaveLength(7);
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
      "3.4 fl oz / 100 mL",
      "50 pads",
      "4 fl oz (118 mL)",
    ]);
    expect(getProduct("night-repair-facial-oil")?.ingredients).toContain("Tanacetum Annuum (Blue Tansy) Leaf Oil");
    expect(getProduct("baobab-body-oil")?.ingredients).toContain("Baobab Oil");
  });
  it("provides concise, approved search descriptions for every product", () => {
    expect(products).toHaveLength(16);
    for (const product of products) {
      expect(product.searchDescription.length).toBeGreaterThan(50);
      expect(product.searchDescription.length).toBeLessThanOrEqual(160);
      expect(product.searchDescription.toLowerCase()).not.toMatch(/whitening|lightening|bleach/);
    }
  });

  it("keeps the four kit collections visible, each item tied to its catalog record", () => {
    expect(SHOW_KIT_COLLECTIONS).toBe(true);
    expect(kits.map((kit) => [kit.title, kit.items.length])).toEqual([
      ["Bright Start AM Kit", 4],
      ["PURETÉ Night Glow Kit", 4],
      ["PURETÉ 8-Step Brightening Kit", 8],
      ["Glow Travel Vault Kit", 4],
    ]);
    for (const item of kits.flatMap((kit) => kit.items)) expect(item.product).toBe(getProduct(item.slug ?? ""));
  });

  it("uses the owner's grouped Bright Start AM picture", () => {
    const brightStart = kits.find((kit) => kit.slug === "bright-start-am");
    expect(brightStart?.image?.src).toBe(
      "/__l5e/assets-v1/35a4b711-0db9-4dcd-9d2e-9dca1b5892ea/bright-start-am-grouped.png",
    );
    expect(brightStart?.image?.alt).toContain("Radiant Day Cream");
    expect(brightStart?.image?.width).toBe(1254);
    expect(brightStart?.image?.height).toBe(1254);
  });

  it("contains the sixteen catalog products with unique slugs", () => {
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
        "Even Tone Underarm & Body Cream",
        "Turmeric & Kojic Acid Cleansing Pads",
        "PURETÉ Botanical Elixir",
      ].sort(),
    );
    expect(new Set(products.map((p) => p.slug)).size).toBe(16);
  });

  it("allows the 100 mL Even Tone cream in the shopping bag", () => {
    const cream = getProduct("even-tone-underarm-body-cream");
    expect(cream?.ingredientsLabel).toBe("Key ingredients");
    expect(cream?.category).toBe("body");
    expect(cream?.images).toHaveLength(3);
    expect(canAddToBag(cream)).toBe(true);
  });

  it("shows the three body wash photos and the owner's supplied details", () => {
    const product = getProduct("papaya-glutathione-brightening-foam-body-wash");
    expect(product?.images.map((photo) => photo.src)).toEqual([
      "/products/purete-papaya-glutathione-brightening-foam-body-wash-01-bottle.webp",
      "/products/purete-papaya-glutathione-brightening-foam-body-wash-02-application.webp",
      "/products/purete-papaya-glutathione-brightening-foam-body-wash-03-papaya.webp",
    ]);
    expect(product?.image).toBe(product?.images[0]?.src);
    expect(product?.size).toBe("8 fl oz / 237 mL");
    expect(product?.price).toBe("$25.99");
    expect(product?.description).toContain("infused with papaya enzymes and glutathione");
    expect(product?.ingredients).toContain("Gently exfoliates with fruit enzymes");
    expect(product?.disclaimer).toBe("For external use only. Avoid contact with eyes. If irritation occurs, discontinue use. Always do a patch test before first full use.");
    expect(product?.directions).toBeNull();
    expect(product?.available).toBe(false);
  });
  it("adds the supplied Blue Nila ingredients, directions and warnings", () => {
    const product = getProduct("blue-nila-face-scrub");
    expect(product?.description).toContain("luxurious exfoliating treatment infused with ancient Blue Nila");
    expect(product?.ingredientsLabel).toBe("Key ingredients");
    expect(product?.ingredients).toContain("Fine Apricot Seed Powder – Gently exfoliates dead skin cells");
    expect(product?.directions).toContain("Gently massage in circular motions for 1–2 minutes, avoiding the eye area.");
    expect(product?.directions).toContain("Use 2–3 times per week for best results.");
    expect(product?.disclaimer).toContain("Not recommended for use on broken or irritated skin.");
  });
  it("adds the supplied sunscreen benefits without whitening or lightening claims", () => {
    const product = getProduct("glow-sunscreen");
    expect(product?.description).toContain("Protect. Glow.");
    expect(product?.description).toContain("mineral sun blockers");
    expect(product?.ingredientsLabel).toBe("Key benefits");
    expect(product?.ingredients).toContain("SPF 50 Broad-Spectrum sun protection");
    expect(product?.ingredients).toContain("No white cast – invisible on all skin tones");
    expect(product?.directions).toBeNull();
    expect(`${product?.description} ${product?.ingredients}`.toLowerCase()).not.toMatch(/whitening|lightening|bleach/);
  });
  it("marks only Botanical Elixir ready without letting local flags bypass live availability", () => {
    for (const p of products.filter((product) => product.slug !== "purete-botanical-elixir")) {
      expect(p.comingSoon).toBe(true);
      expect(p.available).toBe(false);
    }
    const elixir = getProduct("purete-botanical-elixir");
    expect(elixir).toMatchObject({ comingSoon: false, available: true, price: "$99.99", size: "4 fl oz (118 mL)" });
    expect(canAddToBag(elixir)).toBe(true);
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

describe("owner-supplied oil and serum descriptions", () => {
  it.each(["night-repair-facial-oil", "baobab-body-oil", "strong-dark-knuckle-serum"])("%s has a description, ingredients and directions without banned wording", (slug) => {
    const product = getProduct(slug);
    expect(product?.description).toBeTruthy();
    expect(product?.ingredients).toBeTruthy();
    expect(product?.directions).toBeTruthy();
    expect(`${product?.description} ${product?.ingredients} ${product?.directions}`).not.toMatch(/whiten|lighten|bleach/i);
  });
});
