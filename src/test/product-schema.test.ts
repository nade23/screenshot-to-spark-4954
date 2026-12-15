import { describe, expect, it } from "vitest";
import { getProduct, products } from "@/lib/products";
import { productSchema } from "@/lib/product-schema";
import { liveOffer, shopifyProductIds } from "@/lib/shopify";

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
      const data = productSchema(product, liveOffer(product, [variant(product.price!.slice(1))]))!;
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
});
