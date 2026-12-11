import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const track = useRef<HTMLDivElement>(null);
  function select(index: number) {
    const element = track.current;
    if (!element) return;
    element.scrollTo({
      left: index * element.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section
      aria-label={`${product.name} photographs`}
      className="min-w-0 px-4 pt-4 md:px-0 md:pt-0"
    >
      <div
        ref={track}
        data-testid="product-gallery-track"
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-background"
        style={{ scrollbarWidth: "none" }}
        onScroll={(event) => {
          const element = event.currentTarget;
          setActive(Math.round(element.scrollLeft / element.clientWidth));
        }}
      >
        {product.images.map((image, index) => (
          <div
            key={image.src}
            role="group"
            aria-label={`Photograph ${index + 1} of ${product.images.length}`}
            className="aspect-[4/5] w-full shrink-0 snap-center"
          >
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
      <p
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 text-center text-sm text-muted-foreground"
      >
        Photograph {active + 1} of {product.images.length} · Swipe to explore
      </p>
      <div
        role="group"
        aria-label="Choose product photograph"
        className="mt-4 flex flex-wrap justify-center gap-3 pb-6"
      >
        {product.images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            disabled={!ready}
            onClick={() => select(index)}
            aria-label={`Show photograph ${index + 1} of ${product.name}`}
            aria-pressed={active === index}
            className={`h-20 w-16 border-2 bg-background p-1 ${active === index ? "border-primary" : "border-border"}`}
          >
            <img
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
