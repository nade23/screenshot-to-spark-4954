import { pageURL } from "@/lib/seo";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { getProduct, products, canPurchase } from "@/lib/products";
import { useBag } from "@/lib/bag";
import { ProductHelper } from "@/components/ProductHelper";
import { ProductCard } from "@/components/ProductCard";
import texture from "@/assets/texture.jpg";
import ritual from "@/assets/ritual.jpg";

export const Route = createFileRoute("/shop/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { slug: product.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProduct(loaderData.slug) : undefined;
    const title = p ? `${p.name} — PURETÉ` : "Unavailable — PURETÉ";
    const desc = p ? `${p.name}. ${p.tagline}. Coming Soon; not available to purchase.` : "This product could not be found.";
    return {
      links: p ? [{ rel: "canonical", href: pageURL(`/shop/${p.slug}`) }] : [],
      scripts: p ? [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "The Collection", item: pageURL("/shop") }, { "@type": "ListItem", position: 2, name: p.name, item: pageURL(`/shop/${p.slug}`) }] }) }] : [],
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
      <p className="pb-6 text-sm leading-relaxed text-muted-foreground">
        {value ?? "Full details will be shared here soon."}
      </p>
    </details>
  );
}

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const product = getProduct(slug);
  const { add } = useBag();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [active, setActive] = useState(0);
  if (!product) return null;
  const gallery = [product.image, texture, ritual];
  const others = products.filter((p) => p.slug !== slug).filter((p) => p.category === product.category).slice(0, 3);

  function addToBag() {
    if (!canPurchase(product)) return;
    add(product.slug, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <>
      <section className="mx-auto grid max-w-[1440px] md:grid-cols-[1.25fr_1fr] md:gap-16 md:px-12 md:pt-10">
        {/* Gallery */}
        <div>
          <div className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:hidden" onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {gallery.map((src, i) => (
              <img key={i} src={src} alt={`PURETÉ ${product.name}, view ${i + 1}`} loading={i === 0 ? "eager" : "lazy"} width={896} height={1152} className="aspect-[4/5] w-full shrink-0 snap-center object-cover" />
            ))}
          </div>
          <div className="flex justify-center gap-2 py-4 md:hidden">
            {gallery.map((_, i) => (
              <span key={i} className={`h-px transition-all duration-500 ${i === active ? "w-8 bg-foreground" : "w-4 bg-border"}`} />
            ))}
          </div>
          <div className="hidden gap-4 md:grid">
            <img src={product.image} alt={`PURETÉ ${product.name}`} width={896} height={1152} className="aspect-[4/5] w-full object-cover" />
            <div className="grid grid-cols-2 gap-4">
              <img src={texture} alt="Serum and cream texture" loading="lazy" width={1600} height={1008} className="aspect-[4/5] w-full object-cover" />
              <img src={ritual} alt="Serum ritual" loading="lazy" width={1024} height={1280} className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="px-6 pb-16 pt-6 md:sticky md:top-28 md:self-start md:px-0 md:pt-16">
          <nav className="eyebrow text-[0.6rem] text-muted-foreground">
            <Link to="/shop" className="link-lux">Collection</Link>
            <span className="mx-2">/</span>
            <span>{product.category === "face" ? "Face" : "Body"}</span>
          </nav>
          <h1 className="mt-6 break-words text-[2.6rem] leading-[1.1] md:text-[3.8rem]">{product.name}</h1>
          <p className="mt-4 font-serif text-xl italic text-muted-foreground">{product.tagline}</p>

          {(product.price || product.size) && (
            <div className="mt-8 flex items-baseline gap-4">
              {product.price && <span className="text-lg">{product.price}</span>}
              {product.size && <span className="eyebrow text-muted-foreground">{product.size}</span>}
            </div>
          )}

          <div className="mt-10 hidden gap-3 md:flex">
            {canPurchase(product) && <Qty qty={qty} setQty={setQty} />}
            <Button variant="luxury" size="luxury" disabled={!canPurchase(product)} className="flex-1 disabled:opacity-100 disabled:bg-muted disabled:text-muted-foreground" onClick={addToBag}>
              {product.comingSoon ? "Coming soon" : added ? "Added to your bag" : "Add to bag"}
            </Button>
          </div>
          <p className="mt-5 flex items-center gap-2.5 eyebrow text-[0.6rem] text-muted-foreground">
            <span className={`h-1.5 w-1.5 rounded-full ${product.available ? "bg-primary" : "bg-muted-foreground"}`} />
            {product.available ? "In stock" : product.comingSoon ? "Coming soon" : "Currently unavailable"}
          </p>

          <div className="mt-12 border-t border-border">
            <Detail label="Description" value={product.description} open />
            <Detail label="Ingredients" value={product.ingredients} />
            <Detail label="How to use" value={product.directions} />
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
          {product.price && <p className="text-xs text-muted-foreground">{product.price}</p>}
        </div>
        <Button variant="luxury" size="luxury" disabled={!canPurchase(product)} className="shrink-0 px-3 py-3.5 disabled:opacity-100 disabled:bg-muted disabled:text-muted-foreground" onClick={addToBag}>
          {product.comingSoon ? "Coming soon" : added ? "Added" : "Add to bag"}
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
