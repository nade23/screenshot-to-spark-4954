import { useServerFn } from "@tanstack/react-start";
import { startTestCheckout } from "@/lib/checkout.functions";
import { checkIsAdmin } from "@/lib/helper.functions";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";
import { searchProducts, getProduct } from "@/lib/products";
import { useBag } from "@/lib/bag";
import { ProductImage } from "@/components/ProductImage";
import { track } from "@/lib/analytics";

const shopifyVariants: Record<string, string> = {
  "exfoliating-peeling-oil": "47099394621755",
  "night-repair-facial-oil": "45536227098939",
  "baobab-body-oil": "45536193642811",
  "strong-dark-knuckle-serum": "47099403403579",
  "blue-nila-face-scrub": "68203868160315",
  "radiant-day-cream": "68203873435963",
  "night-renewal-cream": "68203874189627",
  "glutathione-gummies": "68203874222395",
  "papaya-glutathione-brightening-foam-body-wash": "68203874976059",
  "face-toner": "68203875729723",
  "glow-sunscreen": "68203876483387",
};

export function ShoppingPanels() {
  const checkAdmin = useServerFn(checkIsAdmin);
  const startTest = useServerFn(startTestCheckout);
  const [testMode, setTestMode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const mode = new URLSearchParams(window.location.search).get("checkoutTest");
    if (!mode) return;
    let active = true;
    checkAdmin().then(({ isAdmin }) => {
      if (active && isAdmin) setTestMode(mode);
    }).catch(() => {});
    return () => { active = false; };
  }, [checkAdmin]);
  const [query, setQuery] = useState("");
  const { items, count, remove } = useBag();
  const lines = Object.entries(items).flatMap(([slug, qty]) => {
    const product = getProduct(slug);
    if (!product?.price) return [];
    const cents = Math.round(Number(product.price.replace("$", "")) * 100);
    return [{ product, qty, total: cents * qty }];
  });
  const shopifyTest = testMode === "shopify";
  const unavailable = lines.filter(({ product }) => !shopifyVariants[product.slug] || !["exfoliating-peeling-oil", "night-repair-facial-oil", "baobab-body-oil", "strong-dark-knuckle-serum"].includes(product.slug));
  const cartPath = lines.map(({ product, qty }) => shopifyVariants[product.slug] + ":" + qty).join(",");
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
          {results.map((product) => <li key={product.slug}><SheetClose asChild><Link to="/shop/$slug" params={{ slug: product.slug }} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-4 py-4"><span aria-hidden="true"><ProductImage product={product} compact /></span><span className="min-w-0"><span className="block font-serif text-xl leading-snug">{product.name}</span><span className="mt-1 block text-sm text-muted-foreground">{product.price ?? "Coming soon"}</span></span></Link></SheetClose></li>)}
        </ul>
      </SheetContent>
    </Sheet>
    <Sheet>
      <SheetTrigger asChild><Button variant="ghost" aria-label="Shopping bag" className="min-h-11 min-w-11 px-2"><ShoppingBag strokeWidth={1.1} /><span className="eyebrow hidden md:inline">Bag</span>{count > 0 && <span>({count})</span>}</Button></SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetTitle className="pr-12 font-serif text-3xl font-normal">Your bag</SheetTitle>
        <SheetDescription>{shopifyTest ? "Shopify checkout preview. Stop before paying. This is a real checkout." : testMode ? "Admin test only · No real charges, shipping fees or taxes." : "Checkout is not available yet."}</SheetDescription>
        {testMode === "returned" && <p>Back from Stripe. Verify the test payment in your Stripe sandbox.</p>}
        {testMode === "cancelled" && <p>Test checkout cancelled.</p>}
        {lines.length ? <div className="min-h-0 flex-1 overflow-y-auto">
          <ul className="divide-y divide-border">
            {lines.map(({ product, qty, total }) => <li key={product.slug} className="flex items-start gap-4 py-5">
              <div className="w-16 shrink-0"><ProductImage product={product} compact /></div>
              <div className="min-w-0 flex-1">
                <SheetClose asChild><Link to="/shop/$slug" params={{ slug: product.slug }} className="font-serif text-xl leading-tight">{product.name}</Link></SheetClose>
                <p className="mt-2 text-sm">{qty} × {product.price}</p>
                <button type="button" className="min-h-11 text-sm underline underline-offset-4" aria-label={"Remove " + product.name} onClick={() => remove(product.slug)}>Remove</button>
              </div>
              <span className="text-sm">{money(total)}</span>
            </li>)}
          </ul>
          <p className="flex justify-between border-t border-border py-4 font-medium"><span>Subtotal</span><span>{money(lines.reduce((sum, line) => sum + line.total, 0))}</span></p>
          {shopifyTest && (unavailable.length ? (
            <p role="status">Remove unavailable items to continue — {unavailable.map(({ product }) => product.name).join(", ")}</p>
          ) : (
            <Button asChild className="w-full" variant="luxury"><a href={"https://nadesh-6390.myshopify.com/cart/" + cartPath}>Continue to Shopify</a></Button>
          ))}
          {testMode && !shopifyTest && <Button className="w-full" variant="luxury" disabled={busy} onClick={async () => {
            setBusy(true);
            setError("");
            try {
              const result = await startTest({ data: lines.map(({ product, qty }) => ({ slug: product.slug, qty })) });
              if ("url" in result && result.url) window.location.assign(result.url);
              else setError(("error" in result && result.error) || "Test checkout unavailable.");
            } catch {
              setError("Check your admin sign-in and cart quantities, then retry.");
            } finally {
              setBusy(false);
            }
          }}>{busy ? "Opening Stripe…" : "Test Stripe Checkout"}</Button>}
          {error && <p role="alert">{error}</p>}
        </div> : <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <ShoppingBag aria-hidden="true" className="mb-6 h-10 w-10 text-primary" strokeWidth={1} />
          <h2 className="text-3xl">Your bag is empty</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Explore the collection to find your skincare essentials.</p>
          <SheetClose asChild><Button asChild variant="luxury" size="luxury" className="mt-8"><Link to="/shop">Explore the collection</Link></Button></SheetClose>
        </div>}
        <p className="border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">When sales open, purchases will be final sale, subject to applicable legal rights. <SheetClose asChild><Link to="/returns" className="underline underline-offset-4">Read the Return &amp; Refund Policy</Link></SheetClose>.</p>
      </SheetContent>
    </Sheet>
  </>;
}
