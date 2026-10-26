import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { getProduct, PENDING } from "@/lib/products";
import { useBag } from "@/lib/bag";
import { ProductHelper } from "@/components/ProductHelper";

export const Route = createFileRoute("/shop/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { slug: product.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProduct(loaderData.slug) : undefined;
    const title = p ? `${p.name} — PURETÉ` : "Product not found — PURETÉ";
    const desc = p ? `${p.name}. ${p.tagline}.` : "This product could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="text-4xl">This product is not available.</h1>
      <Link to="/shop" className="mt-8 inline-block btn-lux">Back to the collection</Link>
    </div>
  ),
  component: ProductPage,
});

function Detail({ label, value }: { label: string; value: string | null }) {
  return (
    <details className="group border-t border-border py-5" open={label === "Description"}>
      <summary className="flex cursor-pointer list-none items-center justify-between eyebrow">
        {label}
        <Plus className="h-3.5 w-3.5 transition-transform duration-500 group-open:rotate-45" strokeWidth={1.25} />
      </summary>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{value ?? PENDING}</p>
    </details>
  );
}

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const product = getProduct(slug)!;
  const { add } = useBag();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-0 pb-24 md:grid-cols-[1.2fr_1fr] md:gap-20 md:px-10 md:pt-12">
      <div className="overflow-hidden bg-ivory">
        <img src={product.image} alt={`PURETÉ ${product.name}`} width={896} height={1152} className="aspect-[4/5] w-full object-cover" />
      </div>
      <div className="px-5 md:sticky md:top-28 md:self-start md:px-0 md:pt-10">
        <Link to="/shop" className="eyebrow text-muted-foreground link-lux">The Collection</Link>
        <h1 className="mt-6 text-4xl md:text-5xl">{product.name}</h1>
        <p className="mt-3 text-muted-foreground">{product.tagline}</p>
        <div className="mt-8 flex items-baseline justify-between border-b border-border pb-6">
          <span className="font-serif text-2xl">{product.price ?? "Price forthcoming"}</span>
          <span className="eyebrow text-muted-foreground">{product.size ?? "Size forthcoming"}</span>
        </div>

        <p className="mt-6 flex items-center gap-2 eyebrow">
          <span className={`h-1.5 w-1.5 rounded-full ${product.available ? "bg-primary" : "bg-muted-foreground"}`} />
          {product.available ? "Available" : "Currently unavailable"}
        </p>

        <div className="mt-6 flex gap-3">
          <div className="flex items-center border border-border">
            <button aria-label="Decrease quantity" className="px-4 py-4" onClick={() => setQty((q) => Math.max(1, q - 1))}>
              <Minus className="h-3 w-3" strokeWidth={1.25} />
            </button>
            <span className="w-6 text-center text-sm">{qty}</span>
            <button aria-label="Increase quantity" className="px-4 py-4" onClick={() => setQty((q) => q + 1)}>
              <Plus className="h-3 w-3" strokeWidth={1.25} />
            </button>
          </div>
          <button
            disabled={!product.available}
            className="btn-lux flex-1 disabled:opacity-40"
            onClick={() => { add(product.slug, qty); setAdded(true); setTimeout(() => setAdded(false), 2200); }}
          >
            {added ? "Added to bag" : "Add to bag"}
          </button>
        </div>

        <div className="mt-12 border-b border-border">
          <Detail label="Description" value={product.description} />
          <Detail label="Ingredients" value={product.ingredients} />
          <Detail label="Directions" value={product.directions} />
        </div>

        <ProductHelper key={product.slug} slug={product.slug} name={product.name} />
      </div>
    </section>
  );
}
