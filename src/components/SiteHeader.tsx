import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";
import { ShoppingPanels } from "@/components/ShoppingPanels";
import { SHOW_KIT_COLLECTIONS } from "@/lib/storefront";

const nav = [
  { to: "/shop", label: "Shop All" },
  { to: "/shop", label: "Kits" },
  { to: "/vitiligo", label: "Vitiligo Care" },
  { to: "/journal", label: "Journal" },
  { to: "/story", label: "Our Story" },
] as const;
const visibleNav = nav.filter((entry) => SHOW_KIT_COLLECTIONS || entry.label !== "Kits");

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-primary py-2.5 text-center text-primary-foreground">
        <p className="eyebrow text-[0.6rem]">Skincare for radiant, even-looking skin</p>
      </div>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-3 md:h-[76px] md:px-12">
          <div className="min-w-0">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="min-h-11 min-w-11 xl:hidden" aria-label="Open menu">
                  <Menu strokeWidth={1} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex w-full flex-col sm:max-w-none">
                <SheetTitle className="pr-12 font-serif text-[1.55rem] font-normal tracking-[0.32em] wordmark-gold">
                  PURETÉ
                </SheetTitle>
                <SheetDescription className="sr-only">Main navigation</SheetDescription>
                <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center px-2">
                  {visibleNav.map((n, i) => (
                    <SheetClose asChild key={n.label}>
                      <Link
                        to={n.to}
                        search={n.label === "Kits" ? { kit: "all" } : {}}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b border-border py-6 font-serif text-[2.4rem] leading-tight"
                      >
                        {n.label}
                        <span className="eyebrow text-primary">0{i + 1}</span>
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
                <p className="pb-6 font-serif text-lg italic text-muted-foreground">Beauty, in its purest form.</p>
              </SheetContent>
            </Sheet>
            <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex xl:gap-6">
              {visibleNav.map((n) => (
                <Link
                  key={n.label}
                  to={n.to}
                  search={n.label === "Kits" ? { kit: "all" } : {}}
                  className="eyebrow link-lux inline-flex min-h-11 items-center"
                  activeProps={{ className: "text-primary" }}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <Link
            to="/"
            className="font-serif text-[1.55rem] leading-none tracking-[0.32em] wordmark-gold md:text-[1.9rem]"
            aria-label="PURETÉ home"
          >
            PURETÉ
          </Link>
          <div className="flex min-w-0 items-center justify-end gap-0 md:gap-2">
            <ShoppingPanels />
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1440px] px-6 pb-6 pt-12 md:px-12 md:pt-16">
        <div className="grid gap-x-8 gap-y-9 lg:grid-cols-[1.4fr_2fr] lg:gap-16">
          <div className="border-b border-primary-foreground/20 pb-8 lg:border-0 lg:pb-0">
            <p className="mb-5 font-serif text-4xl tracking-[0.2em] wordmark-gold md:text-5xl">PURETÉ</p>
            <p className="max-w-sm font-serif text-2xl leading-snug md:text-3xl">
              Thoughtfully refined skincare for hydrated, radiant-looking skin.
            </p>
            <a
              href="mailto:support@pureteskin.com"
              className="mt-5 inline-flex min-h-11 items-center text-sm text-primary-foreground/85 link-lux"
            >
              support@pureteskin.com
            </a>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            <nav aria-label="Footer explore" className="flex min-w-0 flex-col items-start">
              <h2 className="eyebrow mb-3 text-gold">Explore</h2>
              {visibleNav.map((n) => (
                <Link
                  key={n.label}
                  to={n.to}
                  search={n.label === "Kits" ? { kit: "all" } : {}}
                  className="inline-flex min-h-11 items-center text-sm link-lux"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Footer customer care" className="flex min-w-0 flex-col items-start">
              <h2 className="eyebrow mb-3 text-gold">Customer Care</h2>
              <Link to="/faq" className="inline-flex min-h-11 items-center text-sm link-lux">
                FAQ
              </Link>
              <Link to="/contact" className="inline-flex min-h-11 items-center text-sm link-lux">
                Contact Us
              </Link>
              <Link to="/shipping" className="inline-flex min-h-11 items-center text-sm link-lux">
                Shipping Policy
              </Link>
              <Link to="/returns" className="inline-flex min-h-11 items-center text-sm link-lux">
                Returns &amp; Refunds
              </Link>
            </nav>
            <nav
              aria-label="Footer policies"
              className="col-span-2 flex min-w-0 flex-col items-start border-t border-primary-foreground/20 pt-6 sm:col-span-1 sm:border-0 sm:pt-0"
            >
              <h2 className="eyebrow mb-3 text-gold">Policies</h2>
              <div className="flex flex-wrap gap-x-6 sm:flex-col sm:items-start">
                <Link to="/privacy" className="inline-flex min-h-11 items-center text-sm link-lux">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="inline-flex min-h-11 items-center text-sm link-lux">
                  Terms of Service
                </Link>
                <Link to="/disclaimer" className="inline-flex min-h-11 items-center text-sm link-lux">
                  Product Disclaimer
                </Link>
              </div>
            </nav>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/20 pt-6 text-[0.65rem] tracking-[0.12em] text-primary-foreground/75 md:mt-14">
          <span>© PURETÉ</span>
          <span className="font-serif text-base italic tracking-normal">Care that celebrates your skin.</span>
        </div>
      </div>
    </footer>
  );
}
