import { describe, it, expect } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { BagProvider, useBag } from "@/lib/bag";
import { products, canPurchase, searchProducts } from "@/lib/products";

describe("Prelaunch shopping", () => {
  it("keeps all eight products Coming Soon and unpurchasable", () => {
    expect(products).toHaveLength(8);
    for (const product of products) {
      expect(product.comingSoon).toBe(true);
      expect(canPurchase(product)).toBe(false);
    }
  });
  it("rejects direct bag additions for all Coming Soon products", () => {
    const { result } = renderHook(() => useBag(), { wrapper: BagProvider });
    act(() => { for (const product of products) result.current.add(product.slug, 1); });
    expect(result.current.items).toEqual({});
    expect(result.current.count).toBe(0);
  });
  it("rejects Coming Soon even if availability and details are accidentally set", () => {
    const product = products[0];
    if (!product) throw new Error("Missing catalog product");
    expect(canPurchase({ ...product, available: true, price: "test", size: "test", description: "test", ingredients: "test", directions: "test", comingSoon: true })).toBe(false);
  });
  it("searches existing names without inventing results", () => {
    expect(searchProducts("BODY serum").map((p) => p.slug)).toEqual(["dark-spot-correcting-hand-body-serum"]);
    expect(searchProducts("not-a-product")).toEqual([]);
    expect(searchProducts("  ")).toHaveLength(8);
  });
});