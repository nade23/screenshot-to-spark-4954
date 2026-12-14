import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getProduct } from "./products";
import { changeShopifyCart, formatCheckoutUrl, purchasableVariant, readShopifyCart, shopifyProductIds, type ShopifyCart, type ShopifyProduct } from "./shopify";

export type CartItem = { slug: string; lineId: string; variantId: string; quantity: number; amount: string; currencyCode: string };
type CartState = {
  cartId: string | null; checkoutUrl: string | null; items: CartItem[]; busy: boolean; error: string; acknowledged: boolean;
  add: (slug: string, quantity: number, catalog: ShopifyProduct[]) => Promise<boolean>;
  update: (slug: string, quantity: number) => Promise<void>;
  remove: (slug: string) => Promise<void>;
  sync: () => Promise<void>;
  acknowledge: (value: boolean) => Promise<void>;
};
function fromCart(cart: ShopifyCart | null) {
  if (!cart || !cart.lines.nodes.length) return { cartId: null, checkoutUrl: null, items: [], acknowledged: false };
  const items = cart.lines.nodes.map((line) => {
    const slug = Object.entries(shopifyProductIds).find(([, id]) => id === line.merchandise.product.id)?.[0];
    if (!slug) throw new Error("Your cart contains an unrecognized product. Please contact support.");
    return { slug, lineId: line.id, variantId: line.merchandise.id, quantity: line.quantity, amount: line.merchandise.price.amount, currencyCode: line.merchandise.price.currencyCode };
  });
  return { cartId: cart.id, checkoutUrl: formatCheckoutUrl(cart.checkoutUrl), items, acknowledged: cart.attributes.some((a) => a.key === "purete_final_sale_policy" && a.value === "accepted:2026-12-14") };
}
const message = (e: unknown) => e instanceof Error ? e.message : "Your bag could not be updated. Please try again.";

export const useCartStore = create<CartState>()(persist((set, get) => ({
  cartId: null, checkoutUrl: null, items: [], busy: false, error: "", acknowledged: false,
  add: async (slug, quantity, catalog) => {
    const variant = purchasableVariant(getProduct(slug), catalog);
    if (!variant || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 || get().busy) return false;
    if (!useCartStore.persist?.hasHydrated()) await useCartStore.persist?.rehydrate();
    const { cartId, items } = get();
    const existing = items.find((i) => i.slug === slug);
    if ((existing?.quantity ?? 0) + quantity > 99) return false;
    set({ busy: true, error: "" });
    try {
      const cart = !cartId
        ? await changeShopifyCart("cartCreate", { input: { lines: [{ merchandiseId: variant.id, quantity }] } })
        : existing
          ? await changeShopifyCart("cartLinesUpdate", { cartId, lines: [{ id: existing.lineId, quantity: existing.quantity + quantity }] })
          : await changeShopifyCart("cartLinesAdd", { cartId, lines: [{ merchandiseId: variant.id, quantity }] });
      set(fromCart(cart));
      if (!cart) set({ error: "Your bag expired. Please add the product again." });
      return Boolean(cart);
    } catch (e) { set({ error: message(e) }); return false; }
    finally { set({ busy: false }); }
  },
  update: async (slug, quantity) => {
    if (quantity === 0) return get().remove(slug);
    const { cartId, items, busy } = get();
    const item = items.find((i) => i.slug === slug);
    if (!cartId || !item || busy || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return;
    set({ busy: true, error: "" });
    try { set(fromCart(await changeShopifyCart("cartLinesUpdate", { cartId, lines: [{ id: item.lineId, quantity }] }))); }
    catch (e) { set({ error: message(e) }); } finally { set({ busy: false }); }
  },
  remove: async (slug) => {
    const { cartId, items, busy } = get();
    const item = items.find((i) => i.slug === slug);
    if (!cartId || !item || busy) return;
    set({ busy: true, error: "" });
    try { set(fromCart(await changeShopifyCart("cartLinesRemove", { cartId, lineIds: [item.lineId] }))); }
    catch (e) { set({ error: message(e) }); } finally { set({ busy: false }); }
  },
  sync: async () => {
    const { cartId, busy } = get();
    if (!cartId || busy) return;
    set({ busy: true, error: "" });
    try { set(fromCart(await readShopifyCart(cartId))); }
    catch (e) { set({ error: message(e) }); } finally { set({ busy: false }); }
  },
  acknowledge: async (value) => {
    const { cartId, busy } = get();
    if (!cartId || busy) return;
    set({ busy: true, error: "" });
    try { set(fromCart(await changeShopifyCart("cartAttributesUpdate", { cartId, attributes: [{ key: "purete_final_sale_policy", value: value ? "accepted:2026-12-14" : "not_accepted" }] }))); }
    catch (e) { set({ error: message(e) }); } finally { set({ busy: false }); }
  },
}), {
  name: "purete-shopify-cart",
  storage: createJSONStorage(() => localStorage), skipHydration: true,
  // Shopify owns items/prices/acknowledgment; only its opaque cart pointer is saved locally.
  partialize: (state) => ({ cartId: state.cartId }),
}));