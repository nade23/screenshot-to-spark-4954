import { CollectionPrice } from "@/components/CollectionPrice";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";
import { searchProducts, getProduct, kits } from "@/lib/products";
import { useBag } from "@/lib/bag";
import { ProductImage } from "@/components/ProductImage";
import { track } from "@/lib/analytics";
import { useCartStore } from "@/lib/cart-store";
import { SHOPIFY_CHECKOUT_READY } from "@/lib/shopify";

export function ShoppingPanels() {
  const [query, setQuery] = useState("");
  const [bagOpen, setBagOpen] = useState(false);
  const { count, remove, busy, error, canAdd, kitStatus } = useBag();
  const cart = useCartStore();
  const lines = cart.items.flatMap((item) => {
    const product = getProduct(item.slug);
    const kit = kits.find((entry) => entry.slug === item.slug);
    if (!product && !kit) return [];
    return [{ slug: item.slug, name: product?.name ?? kit?.title ?? "", product, kit, ok: product ? canAdd(product) : kitStatus(kit) === "in-stock", qty: item.quantity, total: Math.round(Number(item.amount) * 100) * item.quantity, price: "$" + Number(item.amount).toFixed(2) }];
  });
  const unavailable = lines.some(({ ok }) => !ok);
  const money = (cents: number) => "$" + (cents / 100).toFixed(2);
  const results = searchProducts(query);

  // One search event per pause in typing, so a single query is not recorded
  // once per keystroke.
  useEffect(() => {
    const term = query.trim();
    if (!term) return;
    const timer = setTimeout(() => track("search", { search_term: term }), 900);
    return () => clearTimeout(timer);
  }, [query]);

  return <>
    <Sheet>
      <SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Search products" className="min-h-11 min-w-11"><Search strokeWidth={1.1} /></Button></SheetTrigger>
      <SheetContent className="flex w-full flex-col overflow-y-auto sm:max-w-md">
        <SheetTitle className="pr-12 font-serif text-3xl font-normal">Search PURETÉ</SheetTitle>
        <SheetDescription>Explore the PURETÉ collection.</SheetDescription>
        <label htmlFor="product-search" className="mt-6 text-sm">Product name</label>
        <input id="product-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search oil, cream, gummies…" className="mt-2 min-h-11 w-full border border-input bg-paper px-3 text-base placeholder:text-muted-foreground" />
        <p role="status" className="mt-5 text-sm text-muted-foreground">{results.length ? `${results.length} products${query.trim() ? " found" : " in the collection"}` : "No products found. Try oil, cream, or gummies."}</p>
        <ul className="mt-3 divide-y divide-border">
          {results.map((product) => <li key={product.slug}><SheetClose asChild><Link to="/shop/$slug" params={{ slug: product.slug }} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-4 py-4"><span aria-hidden="true"><ProductImage product={product} compact /></span><span className="min-w-0"><span className="block font-serif text-xl leading-snug">{product.name}</span><span className="mt-1 block text-sm text-muted-foreground"><CollectionPrice product={product} /></span></span></Link></SheetClose></li>)}
        </ul>
      </SheetContent>
    </Sheet>
    <Sheet open={bagOpen} onOpenChange={(open) => { setBagOpen(open); if (open) void cart.sync(); }}>
      <SheetTrigger asChild><Button variant="ghost" aria-label="Shopping bag" className="min-h-11 min-w-11 px-2"><ShoppingBag strokeWidth={1.1} /><span className="eyebrow hidden md:inline">Bag</span>{count > 0 && <span>({count})</span>}</Button></SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetTitle className="pr-12 font-serif text-3xl font-normal">Your bag</SheetTitle>
        <SheetDescription>{SHOPIFY_CHECKOUT_READY ? "Shipping and taxes are calculated at checkout." : "Your bag is saved. Payments are paused while the checkout address is configured."}</SheetDescription>
        {lines.length ? <div className="min-h-0 flex-1 overflow-y-auto">
          <ul className="divide-y divide-border">
            {lines.map(({ slug, name, product, kit, qty, total, price }) => <li key={slug} className="flex items-start gap-4 py-5">
              <div className="w-16 shrink-0">{product ? <ProductImage product={product} compact /> : kit?.image && <img src={kit.image.src} alt="" width={kit.image.width} height={kit.image.height} loading="lazy" decoding="async" className="h-auto w-full rounded-sm object-contain" />}</div>
              <div className="min-w-0 flex-1">
                <SheetClose asChild>{product ? <Link to="/shop/$slug" params={{ slug }} className="font-serif text-xl leading-tight">{name}</Link> : <Link to="/shop" search={{ kit: slug }} className="font-serif text-xl leading-tight">{name}</Link>}</SheetClose>
                <p className="mt-2 text-sm">{qty} × {price}</p>
                <div className="mt-2 flex items-center gap-3">
                  <button type="button" disabled={busy} className="min-h-11 min-w-11 border border-border" aria-label={"Decrease " + name + " quantity"} onClick={() => void cart.update(slug, qty - 1)}>−</button>
                  <span>{qty}</span>
                  <button type="button" disabled={busy || qty >= 99} className="min-h-11 min-w-11 border border-border" aria-label={"Increase " + name + " quantity"} onClick={() => void cart.update(slug, qty + 1)}>+</button>
                </div>
                <button type="button" disabled={busy} className="min-h-11 text-sm underline underline-offset-4" aria-label={"Remove " + name} onClick={() => void remove(slug)}>Remove</button>
              </div>
              <span className="text-sm">{money(total)}</span>
            </li>)}
          </ul>
          <p className="flex justify-between border-t border-border py-4 font-medium"><span>Subtotal</span><span>{money(lines.reduce((sum, line) => sum + line.total, 0))}</span></p>
          {unavailable && <p role="status" className="mb-4 text-sm">An item is unavailable or its price has changed. Remove it and check the collection before continuing.</p>}
          <label className="my-5 flex items-start gap-3 text-sm leading-relaxed">
            <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-primary" checked={cart.acknowledged} disabled={busy} onChange={(e) => void cart.acknowledge(e.target.checked)} />
            <span>I agree to the Returns &amp; Refunds Policy and understand that all sales are final, subject to replacement exceptions and applicable legal rights.</span>
          </label>
          {!SHOPIFY_CHECKOUT_READY && <p className="mb-4 text-sm" role="status">Checkout is not available yet. Your bag is saved; no payment has been taken.</p>}
          <Button className="w-full" variant="luxury" disabled={!SHOPIFY_CHECKOUT_READY || busy || Boolean(error) || unavailable || !cart.acknowledged || !cart.checkoutUrl} onClick={() => {
            if (!SHOPIFY_CHECKOUT_READY || !cart.checkoutUrl || !cart.acknowledged) return;
            window.open(cart.checkoutUrl, "_blank", "noopener,noreferrer");
          }}>{busy ? "Updating bag…" : "Secure checkout"}</Button>
        </div> : <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <ShoppingBag aria-hidden="true" className="mb-6 h-10 w-10 text-primary" strokeWidth={1} />
          <h2 className="text-3xl">Your bag is empty</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Explore the collection to find your skincare essentials.</p>
          <SheetClose asChild><Button asChild variant="luxury" size="luxury" className="mt-8"><Link to="/shop">Explore the collection</Link></Button></SheetClose>
        </div>}
        {error && <p role="alert" className="py-3 text-sm">{error}</p>}
        <p className="border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">All sales are final, subject to replacement exceptions and applicable legal rights. <SheetClose asChild><Link to="/returns" className="underline underline-offset-4">Read the Return &amp; Refund Policy</Link></SheetClose>.</p>
      </SheetContent>
    </Sheet>
  </>;
}
