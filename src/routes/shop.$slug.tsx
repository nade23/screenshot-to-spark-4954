import { CollectionPrice } from "@/components/CollectionPrice";
import { pageURL } from "@/lib/seo";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { getProduct, products } from "@/lib/products";
import { useBag } from "@/lib/bag";
import { ProductHelper } from "@/components/ProductHelper";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { track } from "@/lib/analytics";
import { SHOPIFY_CHECKOUT_READY, readLiveOffer } from "@/lib/shopify";
import { jsonLd, productSchema } from "@/lib/product-schema";

export const Route = createFileRoute("/shop/$slug")({
  staticData: { sitemap: true },
  loader: async ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { slug: product.slug, offer: await readLiveOffer(product) };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProduct(loaderData.slug) : undefined;
    const title = p ? `${p.name} — PURETÉ` : "Unavailable — PURETÉ";
    const productData = p ? productSchema(p, loaderData?.offer) : null;
    const desc = p?.searchDescription ?? "This product could not be found.";
    return {
      links: p ? [{ rel: "canonical", href: pageURL(`/shop/${p.slug}`) }] : [],
      scripts: p ? [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "The Collection", item: pageURL("/shop") }, { "@type": "ListItem", position: 2, name: p.name, item: pageURL(`/shop/${p.slug}`) }] }) }, ...(productData ? [{ type: "application/ld+json", children: jsonLd(productData) }] : [])] : [],
      meta: [
        { title },
        ...(p ? [{ property: "og:url", content: pageURL(`/shop/${p.slug}`) }] : []),
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="text-4xl">This product is not available.</h1>
      <Link to="/shop" className="mt-8 inline-flex btn-lux">Back to the collection</Link>
    </div>
  ),
  component: ProductPage,
});

function Detail({ label, value, open }: { label: string; value: string | null; open?: boolean }) {
  return (
    <details className="group border-b border-border" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 eyebrow">
        {label}
        <Plus className="h-3.5 w-3.5 transition-transform duration-500 group-open:rotate-45" strokeWidth={1} />
      </summary>
      <p className="whitespace-pre-line break-words pb-6 text-sm leading-relaxed text-muted-foreground">
        {value ?? "Full details will be shared here soon."}
      </p>
    </details>
  );
}

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const product = getProduct(slug);
  const { add, canAdd, busy, error } = useBag();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  useEffect(() => { setQty(1); setAdded(false); }, [slug]);

  useEffect(() => {
    if (!product) return;
    track("view_item", {
      item_name: product.name,
      item_id: product.slug,
      item_category: product.category,
    });
  }, [product]);

  if (!product) return null;
  const purchasable = canAdd(product);
  const others = [...products.filter((p) => p.slug !== slug && p.category === product.category), ...products.filter((p) => p.slug !== slug && p.category !== product.category)].slice(0, 3);

  async function addToBag() {
    if (!product || !canAdd(product)) return;
    if (!await add(product.slug, qty)) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <>
      <section className="mx-auto grid max-w-[1440px] md:grid-cols-[1.25fr_1fr] md:gap-16 md:px-12 md:pt-10">
        <ProductGallery key={product.slug} product={product} />

        {/* Info */}
        <div className="px-6 pb-16 pt-6 md:sticky md:top-28 md:self-start md:px-0 md:pt-16">
          <nav className="eyebrow text-[0.6rem] text-muted-foreground">
            <Link to="/shop" className="link-lux">Collection</Link>
            <span className="mx-2">/</span>
            <span>{product.category === "face" ? "Face" : product.category === "body" ? "Body" : "Supplement"}</span>
          </nav>
          <h1 className="mt-6 break-words text-[2.6rem] leading-[1.1] md:text-[3.8rem]">{product.name}</h1>
          {product.tagline && <p className="mt-4 font-serif text-xl italic text-muted-foreground">{product.tagline}</p>}

          {(product.price || product.size) && (
            <div className="mt-8 flex items-baseline gap-4">
              {product.price && <span className="text-lg"><CollectionPrice product={product} /></span>}
              {product.size && <span className="eyebrow text-muted-foreground">{product.size}</span>}
            </div>
          )}

          <div className="mt-10 hidden gap-3 md:flex">
            {purchasable && <Qty qty={qty} setQty={setQty} />}
            <Button variant="luxury" size="luxury" disabled={!purchasable || busy} className="flex-1 disabled:opacity-100" onClick={() => void addToBag()}>
              {!purchasable ? "Not available yet" : busy ? "Updating bag…" : added ? "Added to your bag" : "Add to Cart"}
            </Button>
          </div>
          <p className="mt-5 flex items-center gap-2.5 eyebrow text-[0.6rem] text-muted-foreground">
            <span className={`h-1.5 w-1.5 rounded-full ${purchasable ? "bg-primary" : "bg-muted-foreground"}`} />
            {purchasable ? (SHOPIFY_CHECKOUT_READY ? "Secure checkout" : "Payments currently paused") : "Not available to purchase yet"}
          </p>
          {error && <p role="alert" className="mt-4 text-sm">{error}</p>}

          <div className="mt-12 border-t border-border">
            <Detail label="Product details" value={product.description ?? "Full product details will be shared here."} open />
            {product.ingredients && <Detail label={product.ingredientsLabel ?? "Packaging highlights"} value={product.ingredients} />}
            {product.directions && <Detail label="How to use" value={product.directions} />}
            {product.disclaimer && <Detail label="Warnings & care" value={product.disclaimer} />}
          </div>

          <ProductHelper key={product.slug} slug={product.slug} name={product.name} />
        </div>
      </section>

      {/* Complete the ritual */}
      <section className="border-t border-border bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 md:px-12">
          <div className="mb-12 text-center">
            <p className="eyebrow text-gold">Complete the ritual</p>
            <h2 className="mt-4 text-[2.2rem] md:text-5xl">You may also love</h2>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 md:gap-8">
            {others.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* Mobile sticky purchase bar */}
      <div className="sticky bottom-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <div className="min-w-0 flex-1">
          <p className="break-words font-serif text-base leading-snug">{product.name}</p>
          {product.price && <p className="text-xs text-muted-foreground"><CollectionPrice product={product} /></p>}
        </div>
        <Button variant="luxury" size="luxury" disabled={!purchasable || busy} className="shrink-0 px-3 py-3.5 disabled:opacity-100" onClick={() => void addToBag()}>
          {!purchasable ? "Not available" : busy ? "Updating…" : added ? "Added" : "Add to Cart"}
        </Button>
      </div>
    </>
  );
}

function Qty({ qty, setQty }: { qty: number; setQty: (fn: (q: number) => number) => void }) {
  return (
    <div className="flex items-center border border-border">
      <Button variant="ghost" aria-label="Decrease quantity" className="min-h-11 min-w-11 px-4 py-4" onClick={() => setQty((q) => Math.max(1, q - 1))}>
        <Minus className="h-3 w-3" strokeWidth={1} />
      </Button>
      <span className="w-6 text-center text-sm">{qty}</span>
      <Button variant="ghost" aria-label="Increase quantity" className="min-h-11 min-w-11 px-4 py-4" onClick={() => setQty((q) => q + 1)}>
        <Plus className="h-3 w-3" strokeWidth={1} />
      </Button>
    </div>
  );
}
