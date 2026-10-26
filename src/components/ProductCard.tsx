import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to="/shop/$slug" params={{ slug: product.slug }} className="group block">
      <div className="overflow-hidden bg-ivory">
        <img
          src={product.image}
          alt={`PURETÉ ${product.name}`}
          loading="lazy"
          width={896}
          height={1152}
          className="aspect-[4/5] w-full object-cover img-zoom group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-xl md:text-2xl">{product.name}</h3>
        <span className="eyebrow text-muted-foreground">{product.price ?? "—"}</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{product.tagline}</p>
    </Link>
  );
}

export function Collection({ title, eyebrow, items }: { title: string; eyebrow: string; items: Product[] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 pt-16 md:px-10 md:pt-24">
      <div className="mb-14 max-w-xl fade-up">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-4 text-5xl md:text-6xl">{title}</h1>
      </div>
      <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}
