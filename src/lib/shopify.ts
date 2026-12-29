import { queryOptions } from "@tanstack/react-query";
import { getProduct, kits, type Kit, type Product } from "./products";
import type { LiveOffer } from "./product-schema";

// Shopify's public Storefront token: never use an Admin API token here.
export const SHOPIFY_DOMAIN = "nadesh-6390.myshopify.com";
// Shopify's primary domain is now checkout.pureteskin.com, verified in a browser:
// a test bag returned a checkout.pureteskin.com URL and the page loaded the
// product, price and total with a working "Pay now" control.
export const SHOPIFY_CHECKOUT_READY = true;
const ENDPOINT = `https://${SHOPIFY_DOMAIN}/api/2026-10/graphql.json`;
const STOREFRONT_TOKEN = "9ae1acc845437a2ce28e59f27a5f51a3";
export const shopifyProductIds: Record<string, string> = {
  "exfoliating-peeling-oil": "gid://shopify/Product/8847057682747",
  "night-repair-facial-oil": "gid://shopify/Product/8470016917819",
  "baobab-body-oil": "gid://shopify/Product/8470007742779",
  "strong-dark-knuckle-serum": "gid://shopify/Product/8847059976507",
  "blue-nila-face-scrub": "gid://shopify/Product/15579432911163",
  "radiant-day-cream": "gid://shopify/Product/15579433206075",
  "night-renewal-cream": "gid://shopify/Product/15579433271611",
  "glutathione-gummies": "gid://shopify/Product/15579433337147",
  "papaya-glutathione-brightening-foam-body-wash": "gid://shopify/Product/15579433369915",
  "face-toner": "gid://shopify/Product/15579433435451",
  "turmeric-kojic-acid-cleansing-pads": "gid://shopify/Product/15582104977723",
  "even-tone-underarm-body-cream": "gid://shopify/Product/15581861675323",
  "body-lotion": "gid://shopify/Product/15581887299899",
  "radiance-booster-serum": "gid://shopify/Product/15581887201595",
  "glow-sunscreen": "gid://shopify/Product/15579433500987",
  "purete-botanical-elixir": "gid://shopify/Product/15582147445051",
};
// Kits are ordinary store listings with their own stock: the website's sales channel rejects bundle products.
export const shopifyKitIds: Record<string, string> = {
  "bright-start-am": "gid://shopify/Product/15584884785467",
  "purete-night-glow": "gid://shopify/Product/15584884851003",
  "purete-8-step-brightening": "gid://shopify/Product/15584884916539",
  "glow-travel-vault": "gid://shopify/Product/15584884982075",
};
// Explicit variants are allowed only where the owner supplied the exact store variant ID.
export const shopifyVariantIds: Record<string, string> = {
  "purete-botanical-elixir": "gid://shopify/ProductVariant/68214759588155",
};
export const priceConfirmationPending = new Set<string>();
export type ShopifyVariant = { id: string; title: string; availableForSale: boolean; price: { amount: string; currencyCode: string } };
export type ShopifyProduct = { id: string; title: string; variants: { nodes: ShopifyVariant[] } };

export async function storefrontApiRequest<T>(query: string, variables: Record<string, unknown> = {}, timeoutMs = 15000): Promise<T> {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new Error(response.status === 402 ? "Payments are temporarily unavailable. Please try again later." : "Our store is unavailable. Please try again.");
  const result = await response.json() as { data?: T; errors?: { message: string }[] };
  if (result.errors?.length || !result.data) throw new Error("We couldn’t complete this request. Please try again.");
  return result.data;
}

export const shopifyProductsOptions = () => queryOptions({
  queryKey: ["shopify", "products"],
  queryFn: async () => (await storefrontApiRequest<{ products: { nodes: ShopifyProduct[] } }>(`
    query PureteProducts { products(first: 100) { nodes { id title variants(first: 10) { nodes { id title availableForSale price { amount currencyCode } } } } } }
  `)).products.nodes,
  staleTime: 30000,
  retry: false,
});

export function elixirVariant<T extends ShopifyVariant>(variants: T[]) {
  const intro = variants.find(v => v.id === shopifyVariantIds["purete-botanical-elixir"]);
  const regular = variants.find(v => v.id === "gid://shopify/ProductVariant/68438674112827");
  const selected = intro?.availableForSale ? intro : regular ?? intro;
  if (!selected || selected.price.currencyCode !== "USD") return undefined;
  const amount = Number(selected.price.amount);
  return amount === 99.99 || (selected === intro && amount === 89.99) ? selected : undefined;
}

export function purchasableVariant(product: Product | undefined, catalog: ShopifyProduct[]): ShopifyVariant | undefined {
  if (!product || !product.size || !product.images.length || priceConfirmationPending.has(product.slug)) return undefined;
  const remote = catalog.find((p) => p.id === shopifyProductIds[product.slug]);
  if (!remote) return undefined;
  if (product.slug === "purete-botanical-elixir") {
    const selected = elixirVariant(remote.variants.nodes);
    return selected?.availableForSale ? selected : undefined;
  }
  // Use an owner-supplied exact variant where present; otherwise ambiguity disables purchasing.
  const variantId = shopifyVariantIds[product.slug];
  const variant = variantId
    ? remote.variants.nodes.find((entry) => entry.id === variantId)
    : remote.variants.nodes.length === 1 ? remote.variants.nodes[0] : undefined;
  if (!variant?.availableForSale || variant.price.currencyCode !== "USD" || !Number.isFinite(Number(variant.price.amount)) || Number(variant.price.amount) <= 0) return undefined;
  if (variant.title !== "Default Title" && variant.title !== product.size) return undefined;
  if (product.price !== "$" + Number(variant.price.amount).toFixed(2)) return undefined;
  return variant;
}

export type KitStatus = "in-stock" | "sold-out" | "unavailable";
// A kit sells only at the owner's price, and only while the kit itself and every product inside it are in stock.
export function kitOffer(kit: Kit | undefined, catalog: ShopifyProduct[]): { status: KitStatus; variant?: ShopifyVariant } {
  const remote = kit && catalog.find((p) => p.id === shopifyKitIds[kit.slug]);
  const variant = remote?.variants.nodes[0];
  if (!kit || !remote || !variant || remote.variants.nodes.length !== 1) return { status: "unavailable" };
  if (variant.price.currencyCode !== "USD" || kit.price !== "$" + Number(variant.price.amount).toFixed(2)) return { status: "unavailable" };
  const componentsInStock = kit.items.every((item) => {
    const id = item.slug && shopifyProductIds[item.slug];
    return Boolean(id && catalog.find((p) => p.id === id)?.variants.nodes.some((v) => v.availableForSale));
  });
  return variant.availableForSale && componentsInStock ? { status: "in-stock", variant } : { status: "sold-out" };
}
export function purchasableForSlug(slug: string, catalog: ShopifyProduct[]): ShopifyVariant | undefined {
  const kit = kits.find((entry) => entry.slug === slug);
  return kit ? kitOffer(kit, catalog).variant : purchasableVariant(getProduct(slug), catalog);
}

export function formatCheckoutUrl(value: string): string {
  const url = new URL(value);
  if (url.protocol !== "https:" || !(url.hostname === SHOPIFY_DOMAIN || url.hostname.endsWith(".shopify.com") || url.hostname === "pureteskin.com" || url.hostname === "www.pureteskin.com" || url.hostname === "checkout.pureteskin.com")) throw new Error("We received an invalid checkout address.");
  url.searchParams.set("channel", "online_store");
  return url.toString();
}

export type ShopifyLine = { id: string; quantity: number; merchandise: ShopifyVariant & { product: { id: string } } };
export type ShopifyCart = { id: string; checkoutUrl: string; lines: { nodes: ShopifyLine[] }; attributes: { key: string; value: string }[] };
const CART_FIELDS = `id checkoutUrl attributes { key value } lines(first: 100) { nodes { id quantity merchandise { ... on ProductVariant { id title availableForSale price { amount currencyCode } product { id } } } } }`;
export async function readShopifyCart(id: string) {
  return (await storefrontApiRequest<{ cart: ShopifyCart | null }>(`query PureteCart($id: ID!) { cart(id: $id) { ${CART_FIELDS} } }`, { id })).cart;
}
export async function changeShopifyCart(operation: "cartCreate" | "cartLinesAdd" | "cartLinesUpdate" | "cartLinesRemove" | "cartAttributesUpdate", variables: Record<string, unknown>): Promise<ShopifyCart | null> {
  const args = {
    cartCreate: ["$input: CartInput!", "input: $input"],
    cartLinesAdd: ["$cartId: ID!, $lines: [CartLineInput!]!", "cartId: $cartId, lines: $lines"],
    cartLinesUpdate: ["$cartId: ID!, $lines: [CartLineUpdateInput!]!", "cartId: $cartId, lines: $lines"],
    cartLinesRemove: ["$cartId: ID!, $lineIds: [ID!]!", "cartId: $cartId, lineIds: $lineIds"],
    cartAttributesUpdate: ["$cartId: ID!, $attributes: [AttributeInput!]!", "cartId: $cartId, attributes: $attributes"],
  }[operation];
  const result = await storefrontApiRequest<Record<string, { cart: ShopifyCart | null; userErrors: { message: string }[] }>>(`mutation PureteCart(${args[0]}) { ${operation}(${args[1]}) { cart { ${CART_FIELDS} } userErrors { message } } }`, variables);
  const payload = result[operation];
  if (!payload) throw new Error("We couldn’t retrieve your bag.");
  if (payload.userErrors.some((e) => /cart not found|does not exist/i.test(e.message))) return null;
  if (payload.userErrors.length) throw new Error(payload.userErrors.map((e) => e.message).join(" "));
  if (!payload.cart) throw new Error("We couldn’t create your bag.");
  return payload.cart;
}

// Live price, stock and SKU for the product page's structured data, read on every page load
// so search engines see what the store sells now. Null when the store can't be reached or its
// price differs from the price shown on the page, so the markup never contradicts the page.
export function liveOffer(product: Product, variants: (ShopifyVariant & { sku?: string | null })[]): LiveOffer | null {
  const variantId = shopifyVariantIds[product.slug];
  const variant = product.slug === "purete-botanical-elixir" ? elixirVariant(variants) : variantId
    ? variants.find((entry) => entry.id === variantId)
    : variants.length === 1 ? variants[0] : undefined;
  const amount = Number(variant?.price.amount);
  if (!variant || !Number.isFinite(amount) || amount <= 0 || (product.slug !== "purete-botanical-elixir" && product.price !== "$" + amount.toFixed(2))) return null;
  return { price: amount.toFixed(2), currency: variant.price.currencyCode, available: variant.availableForSale, sku: variant.sku?.trim() || null };
}
export async function readLiveOffer(product: Product, request: typeof storefrontApiRequest = storefrontApiRequest): Promise<LiveOffer | null> {
  const id = shopifyProductIds[product.slug];
  if (!id) return null;
  // Two short attempts instead of one long one: a single slow or dropped store reply
  // must not remove the product details from the page a search engine receives.
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const data = await request<{ product: { variants: { nodes: (ShopifyVariant & { sku: string | null })[] } } | null }>(
        `query PureteOffer($id: ID!) { product(id: $id) { variants(first: 10) { nodes { id title sku availableForSale price { amount currencyCode } } } } }`, { id }, 2500);
      const offer = data.product ? liveOffer(product, data.product.variants.nodes) : null;
      if (!offer) console.warn(`[product-schema] ${product.slug}: store offer missing or different from the page; product details omitted`);
      return offer;
    } catch (error) {
      console.warn(`[product-schema] ${product.slug}: store read failed (attempt ${attempt})`, error instanceof Error ? error.message : "");
    }
  }
  return null;
}
