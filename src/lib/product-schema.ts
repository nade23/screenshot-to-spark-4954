import type { Product } from "./products";
import { pageURL } from "./seo";

// The live price, currency, stock and SKU read from the store for one product.
export type LiveOffer = { price: string; currency: string; available: boolean; sku: string | null };

// Product + Offer structured data for Google. Returns null without a live offer:
// a Product with no offer is invalid, and price or stock must never be guessed.
export function productSchema(product: Product, offer: LiveOffer | null | undefined) {
  if (!offer) return null;
  const url = pageURL(`/shop/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    ...(product.description ? { description: product.description } : {}),
    image: product.images.map((image) => pageURL(image.src)),
    brand: { "@type": "Brand", name: "PURETÉ" },
    url,
    ...(offer.sku ? { sku: offer.sku } : {}),
    offers: {
      "@type": "Offer",
      url,
      price: offer.price,
      priceCurrency: offer.currency,
      availability: offer.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      // Owner's published policy: all sales final. Shipping rates are set at checkout, so none are stated.
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "US",
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
        merchantReturnLink: pageURL("/returns"),
      },
    },
  };
}

export const jsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
