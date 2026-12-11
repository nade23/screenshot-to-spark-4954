import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";
import { ShoppingPanels } from "@/components/ShoppingPanels";

const nav = [
  { to: "/shop", label: "Shop All" },
  { to: "/story", label: "Our Story" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="bg-primary py-2.5 text-center text-primary-foreground">
      <p className="eyebrow text-[0.6rem]">Skincare for radiant, even-looking skin</p>
    </div>
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-3 md:h-[76px] md:px-12">
        <div className="min-w-0">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild><Button variant="ghost" size="icon" className="min-h-11 min-w-11 md:hidden" aria-label="Open menu"><Menu strokeWidth={1} /></Button></SheetTrigger>
            <SheetContent side="left" className="flex w-full flex-col sm:max-w-none">
              <SheetTitle className="pr-12 font-serif text-[1.55rem] font-normal tracking-[0.32em] wordmark-gold">PURETÉ</SheetTitle>
              <SheetDescription className="sr-only">Main navigation</SheetDescription>
              <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center px-2">
                {nav.map((n, i) => <SheetClose asChild key={n.to}><Link to={n.to} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b border-border py-6 font-serif text-[2.4rem] leading-tight">{n.label}<span className="eyebrow text-primary">0{i + 1}</span></Link></SheetClose>)}
              </nav>
              <p className="pb-6 font-serif text-lg italic text-muted-foreground">Beauty, in its purest form.</p>
            </SheetContent>
          </Sheet>
          <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
            {nav.map((n) => <Link key={n.to} to={n.to} className="eyebrow link-lux inline-flex min-h-11 items-center" activeProps={{ className: "text-primary" }}>{n.label}</Link>)}
          </nav>
        </div>
        <Link to="/" className="font-serif text-[1.55rem] leading-none tracking-[0.32em] wordmark-gold md:text-[1.9rem]" aria-label="PURETÉ home">PURETÉ</Link>
        <div className="flex min-w-0 items-center justify-end gap-0 md:gap-2"><ShoppingPanels /></div>
      </div>
    </header>
  </>;
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-20 md:px-12 md:pt-28">
        <div className="grid gap-14 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="max-w-md font-serif text-3xl leading-snug md:text-4xl">
              Thoughtfully refined skincare for hydrated, radiant-looking skin.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <span className="eyebrow mb-2 text-gold">Explore</span>
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="w-fit min-h-11 inline-flex items-center text-sm link-lux">{n.label}</Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className="eyebrow mb-2 text-gold">The House</span>
            <p className="text-sm opacity-70">Care that celebrates your skin.</p>
            <Link to="/faq" className="w-fit min-h-11 inline-flex items-center text-sm link-lux">FAQ</Link>
            <Link to="/contact" className="w-fit min-h-11 inline-flex items-center text-sm link-lux">Contact Us</Link>
            <Link to="/shipping" className="w-fit min-h-11 inline-flex items-center text-sm link-lux">Shipping Policy</Link>
            <Link to="/returns" className="w-fit min-h-11 inline-flex items-center text-sm link-lux">Returns &amp; Refunds</Link>
            <Link to="/privacy" className="w-fit min-h-11 inline-flex items-center text-sm link-lux">Privacy Policy</Link>
            <Link to="/terms" className="w-fit min-h-11 inline-flex items-center text-sm link-lux">Terms of Service</Link>
            <Link to="/disclaimer" className="w-fit min-h-11 inline-flex items-center text-sm link-lux">Product Disclaimer</Link>
          </div>
        </div>
        <p className="mt-24 select-none text-center font-serif text-[22vw] leading-[0.8] tracking-[0.08em] wordmark-gold md:text-[15vw]">PURETÉ</p>
        <div className="mt-8 flex justify-between border-t border-primary-foreground/15 pt-6 eyebrow text-[0.6rem] opacity-60">
          <span>© PURETÉ</span>
          <span>Maison de soin</span>
        </div>
      </div>
    </footer>
  );
}
