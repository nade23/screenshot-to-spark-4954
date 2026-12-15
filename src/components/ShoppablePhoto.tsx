import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { shoppablePhotoProducts } from "@/lib/products";
import { ProductImage } from "@/components/ProductImage";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import facialScrubPortrait from "@/assets/home/facial-scrub-portrait.webp.asset.json";

const positions = [
  { left: "51%", top: "12%" },
  { left: "60%", top: "42%" },
  { left: "24%", top: "82%" },
];

/** Product discovery only: hotspots never imply application instructions. */
export function ShoppablePhoto() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <section aria-label="Explore products in the photo" className="relative isolate">
      <img
        src={facialScrubPortrait.url}
        alt="Smiling woman with a foaming facial scrub on her face."
        width={1780}
        height={738}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
      {shoppablePhotoProducts.map((product, index) => (
        <div
          key={product.slug}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={positions[index]}
        >
          <Popover
            open={openSlug === product.slug}
            onOpenChange={(open) => setOpenSlug(open ? product.slug : null)}
          >
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label={`Explore ${product.name}`}
                className="flex size-11 items-center justify-center rounded-full bg-foreground/65 shadow-sm transition-colors hover:bg-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
              >
                <span aria-hidden="true" className="size-3 rounded-full bg-primary-foreground" />
              </button>
            </PopoverTrigger>
            <PopoverContent side="bottom" sideOffset={8} collisionPadding={12} aria-label={product.name}>
              <div className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-4">
                <ProductImage product={product} compact />
                <div className="min-w-0">
                  <p className="font-serif text-xl leading-tight">{product.name}</p>
                  <Link
                    to="/shop/$slug"
                    params={{ slug: product.slug }}
                    className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    Discover product
                  </Link>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      ))}
    </section>
  );
}