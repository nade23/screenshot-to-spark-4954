import { describe, it, expect } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { BagProvider, useBag } from "@/lib/bag";
import { products, canPurchase, searchProducts } from "@/lib/products";

describe("Prelaunch shopping", () => {
  it("keeps checkout disabled for all products", () => {
    expect(products).toHaveLength(11);
    for (const product of products) {
      expect(product.comingSoon).toBe(true);
      expect(canPurchase(product)).toBe(false);
    }
  });
  it("only accepts toner and sunscreen in the prelaunch bag", () => {
    const { result } = renderHook(() => useBag(), { wrapper: BagProvider });
    act(() => { for (const product of products) result.current.add(product.slug, 1); });
    expect(result.current.items).toEqual({ "face-toner": 1, "glow-sunscreen": 1 });
    expect(result.current.count).toBe(2);
    expect(products.find(p => p.slug === "face-toner")?.price).toBe("$35.99");
    expect(products.find(p => p.slug === "glow-sunscreen")?.price).toBe("$42.99");
    act(() => { result.current.remove("face-toner"); result.current.remove("glow-sunscreen"); });
    expect(result.current.count).toBe(0);
  });
  it("rejects Coming Soon even if availability and details are accidentally set", () => {
    const product = products[0];
    if (!product) throw new Error("Missing catalog product");
    expect(canPurchase({ ...product, available: true, price: "test", size: "test", description: "test", ingredients: "test", directions: "test", comingSoon: true })).toBe(false);
  });
  it("searches existing names without inventing results", () => {
    expect(searchProducts("knuckle serum").map((p) => p.slug)).toEqual(["strong-dark-knuckle-serum"]);
    expect(searchProducts("not-a-product")).toEqual([]);
    expect(searchProducts("  ")).toHaveLength(11);
  });
});
