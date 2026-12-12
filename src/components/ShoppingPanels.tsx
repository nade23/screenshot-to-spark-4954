import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";
import { searchProducts } from "@/lib/products";
import { useBag } from "@/lib/bag";
import { ProductImage } from "@/components/ProductImage";
import { track } from "@/lib/analytics";

export function ShoppingPanels() {
  const [query, setQuery] = useState("");
  const { count } = useBag();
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
          {results.map((product) => <li key={product.slug}><SheetClose asChild><Link to="/shop/$slug" params={{ slug: product.slug }} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-4 py-4"><span aria-hidden="true"><ProductImage product={product} compact /></span><span className="min-w-0"><span className="block font-serif text-xl leading-snug">{product.name}</span><span className="mt-1 block text-sm text-muted-foreground">Not available to purchase yet</span></span></Link></SheetClose></li>)}
        </ul>
      </SheetContent>
    </Sheet>
    <Sheet>
      <SheetTrigger asChild><Button variant="ghost" aria-label="Shopping bag" className="min-h-11 min-w-11 px-2"><ShoppingBag strokeWidth={1.1} /><span className="eyebrow hidden md:inline">Bag</span>{count > 0 && <span>({count})</span>}</Button></SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetTitle className="pr-12 font-serif text-3xl font-normal">Your bag</SheetTitle>
        <SheetDescription>PURETÉ is preparing its collection for launch.</SheetDescription>
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <ShoppingBag aria-hidden="true" className="mb-6 h-10 w-10 text-primary" strokeWidth={1} />
          <h2 className="text-3xl">Your bag is empty</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">PURETÉ products cannot be added to your bag or purchased yet. Checkout is not available.</p>
          <SheetClose asChild><Button asChild variant="luxury" size="luxury" className="mt-8"><Link to="/shop">Explore the collection</Link></Button></SheetClose>
        </div>
        <p className="border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">When sales open, purchases will be final sale, subject to applicable legal rights. <SheetClose asChild><Link to="/returns" className="underline underline-offset-4">Read the Return &amp; Refund Policy</Link></SheetClose>.</p>
      </SheetContent>
    </Sheet>
  </>;
}