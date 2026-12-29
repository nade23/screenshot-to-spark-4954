import { beforeEach, describe, expect, it, vi } from "vitest";
import { getProduct, kits } from "@/lib/products";
import { useCartStore } from "@/lib/cart-store";
import { changeShopifyCart, formatCheckoutUrl, kitOffer, purchasableForSlug, shopifyKitIds, purchasableVariant, readShopifyCart, shopifyProductIds, SHOPIFY_CHECKOUT_READY, type ShopifyCart, type ShopifyProduct } from "@/lib/shopify";

vi.mock("@/lib/shopify", async (original) => ({ ...await original<typeof import("@/lib/shopify")>(), changeShopifyCart: vi.fn(), readShopifyCart: vi.fn() }));
const product = getProduct("exfoliating-peeling-oil")!;
const variant = { id: "gid://shopify/ProductVariant/47099394621755", title: "8 fl oz / 236 mL", availableForSale: true, price: { amount: "78.99", currencyCode: "USD" } };
const remote: ShopifyProduct = { id: shopifyProductIds[product.slug]!, title: product.name, variants: { nodes: [variant] } };
const cart = (quantity = 1, acknowledged = false): ShopifyCart => ({ id: "gid://shopify/Cart/test", checkoutUrl: "https://nadesh-6390.myshopify.com/checkouts/test", attributes: acknowledged ? [{ key: "purete_final_sale_policy", value: "accepted:2026-12-14" }] : [], lines: { nodes: quantity ? [{ id: "line-1", quantity, merchandise: { ...variant, product: { id: remote.id } } }] : [] } });
beforeEach(() => { vi.clearAllMocks(); localStorage.clear(); useCartStore.setState({ cartId: null, items: [], checkoutUrl: null, acknowledged: false, busy: false, error: "" }); });
describe("Shopify purchase rules", () => {
  it("rejects mismatched prices, missing approved imagery, unmapped products and ambiguous variants", () => {
    expect(purchasableVariant({ ...product, price: "$1.00" }, [remote])).toBeUndefined();
    expect(purchasableVariant({ ...product, images: [] }, [remote])).toBeUndefined();
    expect(purchasableVariant({ ...product, slug: "unmapped" }, [remote])).toBeUndefined();
    expect(purchasableVariant(product, [{ ...remote, variants: { nodes: [variant, variant] } }])).toBeUndefined();
  });
  it("sells the toner only as the owner-confirmed 200 mL bottle", () => {
    const toner = getProduct("face-toner")!;
    const storeVariant = { id: "gid://shopify/ProductVariant/68203875729723", title: "6.76 fl oz / 200 mL", availableForSale: true, price: { amount: "35.99", currencyCode: "USD" } };
    const store: ShopifyProduct = { id: shopifyProductIds[toner.slug]!, title: toner.name, variants: { nodes: [storeVariant] } };
    expect(toner.size).toBe("6.76 fl oz / 200 mL");
    expect(purchasableVariant(toner, [store])?.id).toBe(storeVariant.id);
    expect(purchasableVariant(toner, [{ ...store, variants: { nodes: [{ ...storeVariant, title: "6 fl oz / 180 mL" }] } }])).toBeUndefined();
  });
  it("adds one Botanical Elixir using its exact live variant and price", async () => {
    const elixir = getProduct("purete-botanical-elixir")!;
    const elixirVariant = { id: "gid://shopify/ProductVariant/68214759588155", title: "Default Title", availableForSale: true, price: { amount: "99.99", currencyCode: "USD" } };
    const inactiveVariant = { ...elixirVariant, id: "gid://shopify/ProductVariant/68438674112827", title: "Regular", availableForSale: false };
    const listing: ShopifyProduct = { id: shopifyProductIds[elixir.slug]!, title: elixir.name, variants: { nodes: [elixirVariant, inactiveVariant] } };
    const elixirCart: ShopifyCart = { id: "gid://shopify/Cart/elixir-test", checkoutUrl: "https://checkout.pureteskin.com/cart/c/elixir-test", attributes: [], lines: { nodes: [{ id: "elixir-line", quantity: 1, merchandise: { ...elixirVariant, product: { id: listing.id } } }] } };
    vi.mocked(changeShopifyCart).mockResolvedValueOnce(elixirCart);

    expect(purchasableForSlug(elixir.slug, [listing])?.id).toBe(elixirVariant.id);
    expect(purchasableForSlug(elixir.slug, [{ ...listing, variants: { nodes: [{ ...elixirVariant, availableForSale: false }, inactiveVariant] } }])).toBeUndefined();
    expect(await useCartStore.getState().add(elixir.slug, 1, [listing])).toBe(true);
    expect(changeShopifyCart).toHaveBeenCalledWith("cartCreate", { input: { lines: [{ merchandiseId: elixirVariant.id, quantity: 1 }] } });
    expect(useCartStore.getState().items).toEqual([{ slug: elixir.slug, lineId: "elixir-line", variantId: elixirVariant.id, quantity: 1, amount: "99.99", currencyCode: "USD" }]);
  });
  it("creates an API cart then updates the same line, never a manual checkout permalink", async () => {
    vi.mocked(changeShopifyCart).mockResolvedValueOnce(cart()).mockResolvedValueOnce(cart(2));
    expect(await useCartStore.getState().add(product.slug, 1, [remote])).toBe(true);
    expect(changeShopifyCart).toHaveBeenCalledWith("cartCreate", { input: { lines: [{ merchandiseId: variant.id, quantity: 1 }] } });
    expect(useCartStore.getState().acknowledged).toBe(false);
    expect(await useCartStore.getState().add(product.slug, 1, [remote])).toBe(true);
    expect(changeShopifyCart).toHaveBeenLastCalledWith("cartLinesUpdate", { cartId: cart().id, lines: [{ id: "line-1", quantity: 2 }] });
    expect(useCartStore.getState().items[0]?.quantity).toBe(2);
    expect(new URL(useCartStore.getState().checkoutUrl!).searchParams.get("channel")).toBe("online_store");
  });
  it("records final-sale acceptance in Shopify before marking it accepted", async () => {
    useCartStore.setState({ cartId: cart().id, items: [{ slug: product.slug, lineId: "line-1", variantId: variant.id, quantity: 1, amount: "78.99", currencyCode: "USD" }] });
    vi.mocked(changeShopifyCart).mockResolvedValue(cart(1, true));
    await useCartStore.getState().acknowledge(true);
    expect(changeShopifyCart).toHaveBeenCalledWith("cartAttributesUpdate", { cartId: cart().id, attributes: [{ key: "purete_final_sale_policy", value: "accepted:2026-12-14" }] });
    expect(useCartStore.getState().acknowledged).toBe(true);
  });
  it("keeps the cart on errors and clears it after Shopify reports expiration or completion", async () => {
    useCartStore.setState({ cartId: cart().id, items: [{ slug: product.slug, lineId: "line-1", variantId: variant.id, quantity: 1, amount: "78.99", currencyCode: "USD" }] });
    vi.mocked(readShopifyCart).mockRejectedValueOnce(new Error("Offline")).mockResolvedValueOnce(null);
    await useCartStore.getState().sync();
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().error).toBe("Offline");
    await useCartStore.getState().sync();
    expect(useCartStore.getState().items).toEqual([]);
    expect(useCartStore.getState().cartId).toBeNull();
  });
  it("rejects invalid quantities before making a Shopify request", async () => {
    for (const quantity of [0, -1, 1.5, 100]) expect(await useCartStore.getState().add(product.slug, quantity, [remote])).toBe(false);
    expect(changeShopifyCart).not.toHaveBeenCalled();
  });
  it("only accepts HTTPS Shopify checkout URLs", () => {
    expect(new URL(formatCheckoutUrl("https://www.pureteskin.com/checkouts/test")).searchParams.get("channel")).toBe("online_store");
    expect(new URL(formatCheckoutUrl("https://www.pureteskin.com/checkouts/test")).hostname).toBe("www.pureteskin.com");
    expect(new URL(formatCheckoutUrl("https://checkout.pureteskin.com/checkouts/test")).hostname).toBe("checkout.pureteskin.com");
    expect(() => formatCheckoutUrl("https://example.com/checkout")).toThrow();
    expect(() => formatCheckoutUrl("javascript:alert(1)")).toThrow();
  });
  it("opens payments only now that the Shopify checkout address is verified", () => {
    expect(SHOPIFY_CHECKOUT_READY).toBe(true);
    expect(new URL(formatCheckoutUrl("https://checkout.pureteskin.com/cart/c/test")).searchParams.get("channel")).toBe("online_store");
  });
});

describe("kit purchase rules", () => {
  const kit = kits.find((entry) => entry.slug === "bright-start-am")!;
  const stocked = (id: string, price: string, availableForSale = true): ShopifyProduct => ({ id, title: "", variants: { nodes: [{ id: id + "/v", title: "Default Title", availableForSale, price: { amount: price, currencyCode: "USD" } }] } });
  const components = kit.items.map((item) => stocked(shopifyProductIds[item.slug!]!, "1.00"));
  const kitListing = stocked(shopifyKitIds[kit.slug]!, "169.99");
  it("charges the owner's kit prices", () => {
    expect(kits.map((entry) => [entry.title, entry.price])).toEqual([
      ["Bright Start AM Kit", "$169.99"],
      ["PURETÉ Night Glow Kit", "$179.99"],
      ["PURETÉ 8-Step Brightening Kit", "$429.99"],
      ["Glow Travel Vault Kit", "$239.99"],
    ]);
  });
  it("is in stock only while the kit and every product inside it are in stock", () => {
    expect(kitOffer(kit, [kitListing, ...components]).status).toBe("in-stock");
    expect(kitOffer(kit, [stocked(kitListing.id, "169.99", false), ...components]).status).toBe("sold-out");
    expect(kitOffer(kit, [kitListing, ...components.slice(1), { ...components[0]!, variants: { nodes: [{ ...components[0]!.variants.nodes[0]!, availableForSale: false }] } }]).status).toBe("sold-out");
    expect(kitOffer(kit, [kitListing, ...components.slice(1)]).status).toBe("sold-out");
  });
  it("cannot be bought when the store price differs or the kit is not listed", () => {
    expect(kitOffer(kit, [stocked(kitListing.id, "190.96"), ...components]).status).toBe("unavailable");
    expect(kitOffer(kit, components).status).toBe("unavailable");
    expect(purchasableForSlug(kit.slug, [stocked(kitListing.id, "190.96"), ...components])).toBeUndefined();
    expect(purchasableForSlug(kit.slug, [kitListing, ...components])?.id).toBe(kitListing.id + "/v");
  });
});
