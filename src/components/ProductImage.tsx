import type { Product } from "@/lib/products";
import { ProductComingSoon } from "@/components/ProductComingSoon";

/** Only the active catalog's owner-approved photography is rendered. */
export function ProductImage({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  const cover = product.images[0];
  if (!cover) return <ProductComingSoon compact={compact} />;
  return (
    <img
      src={cover.src}
      alt={cover.alt}
      width={cover.width}
      height={cover.height}
      loading="lazy"
      decoding="async"
      className="aspect-[4/5] w-full bg-background object-contain"
    />
  );
}
