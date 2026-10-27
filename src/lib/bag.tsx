import { createContext, useContext, useState, type ReactNode } from "react";
import { canPurchase, getProduct } from "@/lib/products";

type Bag = { items: Record<string, number>; count: number; add: (slug: string, qty: number) => void };
const BagContext = createContext<Bag | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const add = (slug: string, qty: number) => {
    if (!canPurchase(getProduct(slug)) || !Number.isInteger(qty) || qty < 1) return;
    setItems((prev) => ({ ...prev, [slug]: (prev[slug] ?? 0) + qty }));
  };
  const count = Object.values(items).reduce((a, b) => a + b, 0);
  return <BagContext.Provider value={{ items, count, add }}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used within BagProvider");
  return ctx;
}
