import { describe, expect, it } from "vitest";
import { getProduct, products } from "@/lib/products";
import { productSchema } from "@/lib/product-schema";
import { liveOffer, readLiveOffer, shopifyProductIds, shopifyVariantIds } from "@/lib/shopify";

const variant = (amount: string, availableForSale = true, sku: string | null = null) => ({ id: "v", title: "Default Title", availableForSale, sku, price: { amount, currencyCode: "USD" } });

describe("product structured data", () => {
  const oil = getProduct("exfoliating-peeling-oil")!;

  it("states the store's live price, currency, stock and SKU", () => {
    const data = productSchema(oil, liveOffer(oil, [variant("78.99", true, "58")]))!;
    expect(data.name).toBe("Extra Exfoliating Peeling Oil");
    expect(data.brand).toEqual({ "@type": "Brand", name: "PURETÉ" });
    expect(data.url).toBe("https://pureteskin.com/shop/exfoliating-peeling-oil");
    expect(data.sku).toBe("58");
    expect(data.image).toHaveLength(oil.images.length);
    for (const image of data.image) expect(image).toMatch(/^https:\/\/pureteskin\.com\/products\//);
    expect(data.offers).toMatchObject({ price: "78.99", priceCurrency: "USD", availability: "https://schema.org/InStock", url: data.url });
  });

  it("uses Botanical Elixir's exact variant when the store also returns an inactive one", () => {
    const elixir = getProduct("purete-botanical-elixir")!;
    const selected = { ...variant("99.99"), id: shopifyVariantIds[elixir.slug]! };
    const inactive = { ...variant("99.99", false), id: "gid://shopify/ProductVariant/68438674112827", title: "Regular" };
    expect(liveOffer(elixir, [selected, inactive])).toEqual({ price: "99.99", currency: "USD", available: true, sku: null });
    expect(liveOffer(elixir, [{ ...selected, availableForSale: false }, inactive])?.available).toBe(false);
  });

  it("reports sold-out stock as out of stock", () => {
    expect(productSchema(oil, liveOffer(oil, [variant("78.99", false)]))!.offers.availability).toBe("https://schema.org/OutOfStock");
  });

  it("publishes nothing when the store is unreachable, the price differs from the page, or the variant is ambiguous", () => {
    expect(productSchema(oil, null)).toBeNull();
    expect(liveOffer(oil, [variant("70.00")])).toBeNull();
    expect(liveOffer(oil, [variant("78.99"), variant("78.99")])).toBeNull();
  });

  it("never invents ratings, reviews, a SKU or a description", () => {
    for (const product of products) {
      const liveVariant = { ...variant(product.price!.slice(1)), id: shopifyVariantIds[product.slug] ?? "v" };
      const data = productSchema(product, liveOffer(product, [liveVariant]))!;
      expect(data).not.toHaveProperty("aggregateRating");
      expect(data).not.toHaveProperty("review");
      expect(data).not.toHaveProperty("sku");
      expect("description" in data).toBe(Boolean(product.description));
    }
  });

  it("marks all sales final and covers every product in the catalog", () => {
    expect(productSchema(oil, liveOffer(oil, [variant("78.99")]))!.offers.hasMerchantReturnPolicy).toMatchObject({ returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted", merchantReturnLink: "https://pureteskin.com/returns" });
    expect(products.map((p) => p.slug).filter((slug) => !shopifyProductIds[slug])).toEqual([]);
  });

  it("tries the store a second time before leaving the product details out", async () => {
    const reply = { product: { variants: { nodes: [variant("78.99", true, "58")] } } };
    let calls = 0;
    const flaky = (async () => { if (++calls === 1) throw new Error("timeout"); return reply; }) as unknown as Parameters<typeof readLiveOffer>[1];
    expect(await readLiveOffer(oil, flaky)).toEqual({ price: "78.99", currency: "USD", available: true, sku: "58" });
    expect(calls).toBe(2);
    const down = (async () => { throw new Error("down"); }) as unknown as Parameters<typeof readLiveOffer>[1];
    expect(await readLiveOffer(oil, down)).toBeNull();
  });
});
