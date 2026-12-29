import { useQuery } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { elixirVariant, shopifyProductIds, shopifyProductsOptions } from "@/lib/shopify";

export function CollectionPrice({ product }: { product: { slug: string; price?: string | null } }) {
  return product.slug === "purete-botanical-elixir" ? <ElixirPrice /> : <>{product.price ?? "Details to follow"}</>;
}

function ElixirPrice() {
  const hydrated = useHydrated();
  const catalog = useQuery(shopifyProductsOptions());
  if (!hydrated || catalog.isPending) return <>Loading price…</>;
  const item = catalog.data?.find(p => p.id === shopifyProductIds["purete-botanical-elixir"]);
  const selected = elixirVariant(item?.variants.nodes ?? []);
  return <>{selected ? "$" + Number(selected.price.amount).toFixed(2) : "Price unavailable"}</>;
}
