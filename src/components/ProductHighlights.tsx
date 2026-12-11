import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { featuredProducts } from "@/lib/products";
import { ProductImage } from "@/components/ProductImage";

/** An editorial carousel, not customer testimonials. Facts come from the catalog. */
export function ProductHighlights() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const product = featuredProducts[index];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const stopForReducedMotion = () => {
      if (preference.matches) setPlaying(false);
    };
    preference.addEventListener("change", stopForReducedMotion);
    return () => preference.removeEventListener("change", stopForReducedMotion);
  }, []);

  useEffect(() => {
    if (!playing || featuredProducts.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % featuredProducts.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing]);

  if (!product) return null;

  return (
    <section
      aria-label="PURETÉ product highlights"
      aria-roledescription="carousel"
      className="border-y border-gold/25 bg-paper px-6 py-16 text-center md:py-24"
    >
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow text-gold">In focus</p>
        <h2 className="mt-4 text-3xl md:text-5xl">Discover PURETÉ</h2>
        <div aria-live={playing ? "off" : "polite"} aria-atomic="true" className="mt-8">
          <div role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${featuredProducts.length}`}>
            <div className="mx-auto size-24 overflow-hidden rounded-full border border-gold/30 bg-background p-2 [&_img]:h-full [&_img]:w-full">
              <ProductImage product={product} compact />
            </div>
            <h3 className="mx-auto mt-6 min-h-20 max-w-md font-serif text-2xl italic leading-snug md:text-3xl">{product.name}</h3>
            <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted-foreground">
              {product.size}
              {product.ingredients && <><br />{product.ingredients}</>}
            </p>
            <p className="mt-3 eyebrow text-gold">Coming Soon</p>
            <Link to="/shop/$slug" params={{ slug: product.slug }} className="mt-5 inline-block text-sm underline underline-offset-4">Explore this product</Link>
          </div>
        </div>
        <div className="mt-7 flex justify-center gap-1" aria-label="Choose a product highlight">
          {featuredProducts.map((item, position) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Show ${item.name}`}
              aria-pressed={position === index}
              onClick={() => { setPlaying(false); setIndex(position); }}
              className="flex size-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span aria-hidden="true" className={`size-2.5 rounded-full ${position === index ? "bg-primary" : "border border-primary/50"}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setPlaying((current) => !current)} className="min-h-11 px-4 text-xs underline underline-offset-4">
          {playing ? "Pause highlights" : "Play highlights"}
        </button>
      </div>
    </section>
  );
}