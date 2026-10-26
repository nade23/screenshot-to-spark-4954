import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";

export function ProductCard({ product, index }: { product: Product; index?: number }) {
  return (
    <Link to="/shop/$slug" params={{ slug: product.slug }} className="group block">
      <div className="relative overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={`PURETÉ ${product.name}`}
          loading="lazy"
          width={896}
          height={1152}
          className="aspect-[4/5] w-full object-cover img-zoom group-hover:scale-[1.035]"
        />
        {index !== undefined && (
          <span className="absolute left-4 top-4 eyebrow text-[0.6rem] text-muted-foreground">N° 0{index + 1}</span>
        )}
        <span className="absolute inset-x-4 bottom-4 hidden translate-y-2 bg-background/95 py-3 text-center eyebrow opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          Discover
        </span>
      </div>
      <div className="mt-5 text-center">
        <p className="eyebrow text-[0.6rem] text-muted-foreground">{product.category === "face" ? "Face" : "Body"}</p>
        <h3 className="mt-2 font-serif text-[1.35rem] leading-tight md:text-2xl">{product.name}</h3>
        <p className="mt-1.5 text-[0.8rem] text-muted-foreground">{product.tagline}</p>
        {product.comingSoon ? <p className="mt-2 eyebrow text-[0.6rem] text-gold">Coming soon</p> : product.price && <p className="mt-2 text-sm">{product.price}</p>}
      </div>
    </Link>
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
          {items.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </section>
    </>
  );
}
