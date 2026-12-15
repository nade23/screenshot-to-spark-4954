import { describe, it, expect } from "vitest";
import { products, canPurchase, searchProducts } from "@/lib/products";
import { purchasableVariant, shopifyProductIds, type ShopifyProduct } from "@/lib/shopify";

describe("Shopping eligibility", () => {
  it("keeps local pending records from enabling a purchase without Shopify", () => {
    for (const product of products) {
      expect(canPurchase(product)).toBe(false);
      expect(purchasableVariant(product, [])).toBeUndefined();
    }
  });
  it("accepts the confirmed toner and sunscreen prices only with live available Shopify matches", () => {
    for (const [slug, amount] of [["face-toner", "35.99"], ["glow-sunscreen", "42.99"]]) {
      if (!slug || !amount) throw new Error("Missing fixture");
      const product = products.find(p => p.slug === slug);
      const remote: ShopifyProduct = { id: shopifyProductIds[slug] ?? "", title: product?.name ?? "", variants: { nodes: [{ id: "gid://shopify/ProductVariant/test", title: product?.size ?? "", availableForSale: true, price: { amount, currencyCode: "USD" } }] } };
      expect(purchasableVariant(product, [remote])?.price.amount).toBe(amount);
      expect(purchasableVariant(product, [{ ...remote, variants: { nodes: remote.variants.nodes.map(v => ({ ...v, availableForSale: false })) } }])).toBeUndefined();
    }
  });
  it("rejects local flags even if availability and details are accidentally set", () => {
    const product = products[0];
    if (!product) throw new Error("Missing catalog product");
    expect(canPurchase({ ...product, available: true, price: "test", size: "test", description: "test", ingredients: "test", directions: "test", comingSoon: true })).toBe(false);
  });
  it("searches existing names without inventing results", () => {
    expect(searchProducts("knuckle serum").map(p => p.slug)).toEqual(["strong-dark-knuckle-serum"]);
    expect(searchProducts("not-a-product")).toEqual([]);
    expect(searchProducts("  ")).toHaveLength(15);
  });
});
