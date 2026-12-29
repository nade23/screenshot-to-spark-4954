import { CollectionPrice } from "@/components/CollectionPrice";
import { Link } from "@tanstack/react-router";
import { type Product } from "@/lib/products";
import { ProductImage } from "@/components/ProductImage";
import { Button } from "@/components/ui/button";
import { useBag } from "@/lib/bag";

export function ProductCard({ product }: { product: Product }) {
  const { add, canAdd: isPurchasable, busy } = useBag();
  const productName = product.name;
  const canAdd = isPurchasable(product);
  return (
    <article className="flex min-w-0 flex-col">
      <Link to="/shop/$slug" params={{ slug: product.slug }} className="group flex flex-1 flex-col">
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-background [&>img]:h-full [&>img]:object-contain">
        <ProductImage product={product} />
        <span className="absolute inset-x-4 bottom-4 hidden translate-y-2 bg-background/95 py-3 text-center eyebrow opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          Discover
        </span>
      </div>
      <div className="mt-5 flex flex-1 flex-col text-center">
        <h2 className="font-serif text-lg leading-tight [overflow-wrap:anywhere] sm:text-xl md:text-2xl">{product.name}</h2>
        {product.price && <p className="mt-auto pt-2 text-sm tabular-nums"><CollectionPrice product={product} /></p>}
      </div>
      </Link>
      {product.price && (
        <Button
          variant="luxury"
          size="luxury"
          className="mt-4 w-full px-2 disabled:opacity-100"
          disabled={!canAdd || busy}
          aria-label={product.allowBag === false ? `${productName} coming soon` : `Add ${productName} to cart`}
          onClick={() => add(product.slug, 1)}
        >
          {product.allowBag === false ? "Coming soon" : busy && canAdd ? "Updating bag…" : "Add to cart"}
        </Button>
      )}
    </article>
  );
}

export function Collection({ title, eyebrow, intro, items }: { title: string; eyebrow: string; intro?: string; items: Product[] }) {
  return (
    <>
      <section className="mx-auto max-w-[1440px] px-6 pb-12 pt-16 text-center md:px-12 md:pb-20 md:pt-24">
        <p className="eyebrow text-gold fade-up">{eyebrow}</p>
        <h1 className="mt-5 text-[2.75rem] leading-none md:text-7xl fade-up">{title}</h1>
        {intro && <p className="mx-auto mt-6 max-w-md text-[0.95rem] text-muted-foreground fade-up">{intro}</p>}
      </section>
      <section className="mx-auto max-w-[1440px] px-4 pb-28 md:px-12">
        <div className="mb-8 flex justify-between border-y border-border py-4 eyebrow text-[0.6rem] text-muted-foreground">
          <span>{items.length} {items.length === 1 ? "piece" : "pieces"}</span>
          <span>Curated by PURETÉ</span>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-20 lg:grid-cols-4">
          {items.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </>
  );
}
