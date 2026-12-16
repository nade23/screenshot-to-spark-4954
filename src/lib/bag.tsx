import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { type Kit, type Product } from "@/lib/products";
import { kitOffer, purchasableVariant, shopifyProductsOptions, type KitStatus } from "./shopify";
import { useCartStore } from "./cart-store";

type Bag = { items: Record<string, number>; count: number; busy: boolean; error: string; canAdd: (product: Product | undefined) => boolean; kitStatus: (kit: Kit | undefined) => KitStatus; remove: (slug: string) => Promise<void>; add: (slug: string, qty: number) => Promise<boolean> };
const BagContext = createContext<Bag | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const catalog = useQuery(shopifyProductsOptions());
  const cart = useCartStore();
  const items = Object.fromEntries(cart.items.map((item) => [item.slug, item.quantity]));
  const add = (slug: string, qty: number) => cart.add(slug, qty, catalog.data ?? []);
  const canAdd = (product: Product | undefined) => hydrated && Boolean(purchasableVariant(product, catalog.data ?? []));
  const kitStatus = (kit: Kit | undefined): KitStatus => hydrated && catalog.data ? kitOffer(kit, catalog.data).status : "unavailable";
  useEffect(() => {
    void Promise.resolve(useCartStore.persist?.rehydrate()).then(() => useCartStore.getState().sync());
    const sync = () => { if (document.visibilityState === "visible") void useCartStore.getState().sync(); };
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  const count = Object.values(items).reduce((a, b) => a + b, 0);
  return <BagContext.Provider value={{ items, count, add, canAdd, kitStatus, remove: cart.remove, busy: !hydrated || cart.busy || catalog.isPending, error: cart.error || (catalog.isError ? "We couldn’t load product availability. Please try again." : "") }}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used within BagProvider");
  return ctx;
}
