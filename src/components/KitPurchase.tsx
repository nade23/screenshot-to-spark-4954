import { useState } from "react";
import { type Kit } from "@/lib/products";
import { useBag } from "@/lib/bag";

const labels = { "in-stock": "In Stock", "sold-out": "Sold Out", unavailable: "Not available to purchase yet" } as const;

// Kit price, stock status and buy button. Never shows a quantity: only In Stock or Sold Out.
export function KitPurchase({ kit, onDark = false }: { kit: Kit; onDark?: boolean }) {
  const { add, kitStatus, busy } = useBag();
  const [added, setAdded] = useState(false);
  const status = kitStatus(kit);
  const inStock = status === "in-stock";
  return (
    <div className="mt-4">
      <p className="text-lg tabular-nums">{kit.price}</p>
      {!busy && (
        <p className={"mt-1 flex items-center gap-2 text-sm " + (onDark ? "text-primary-foreground/80" : "text-muted-foreground")}>
          <span aria-hidden="true" className={"h-1.5 w-1.5 rounded-full " + (inStock ? "bg-gold" : onDark ? "bg-primary-foreground/50" : "bg-muted-foreground")} />
          {labels[status]}
        </p>
      )}
      <button
        type="button"
        disabled={!inStock || busy}
        aria-label={inStock ? `Add ${kit.title} to bag` : `${kit.title}: ${labels[status]}`}
        className={
          "eyebrow mt-4 inline-flex min-h-12 w-full items-center justify-center border px-6 transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto " +
          (onDark
            ? "border-gold text-gold enabled:hover:bg-gold enabled:hover:text-primary"
            : "border-primary bg-primary text-primary-foreground enabled:hover:bg-primary/90")
        }
        onClick={async () => { if (await add(kit.slug, 1)) setAdded(true); }}
      >
        {busy ? "Updating bag\u2026" : status === "sold-out" ? "Sold Out" : !inStock ? "Not available yet" : added ? "Added to your bag" : "Add to bag"}
      </button>
    </div>
  );
}
