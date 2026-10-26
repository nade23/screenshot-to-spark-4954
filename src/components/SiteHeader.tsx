import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useBag } from "@/lib/bag";

const nav = [
  { to: "/shop", label: "Shop" },
  { to: "/face", label: "Face" },
  { to: "/body", label: "Body" },
  { to: "/story", label: "Our Story" },
] as const;

export function SiteHeader() {
  const { count } = useBag();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
        <div className="flex items-center gap-10">
          <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu className="h-5 w-5" strokeWidth={1.25} />
          </button>
          <Link to="/" className="font-serif text-2xl tracking-[0.18em] md:text-[1.7rem]">PURETÉ</Link>
          <nav className="hidden items-center gap-9 md:flex">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="eyebrow link-lux" activeProps={{ className: "text-primary" }}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-5">
          <button aria-label="Search" className="transition-opacity hover:opacity-60">
            <Search className="h-[18px] w-[18px]" strokeWidth={1.25} />
          </button>
          <button aria-label="Shopping bag" className="relative transition-opacity hover:opacity-60">
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.25} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] text-primary-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background fade-up md:hidden">
          <div className="flex h-16 items-center justify-between px-5">
            <span className="font-serif text-2xl tracking-[0.18em]">PURETÉ</span>
            <button aria-label="Close menu" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-8 px-8">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-serif text-4xl">
                {n.label}
              </Link>
            ))}
          </nav>
          <p className="eyebrow px-8 pb-10 text-muted-foreground">Beauty, in its purest form.</p>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-serif text-3xl tracking-[0.18em]">PURETÉ</p>
          <p className="mt-4 max-w-xs text-sm opacity-70">Thoughtfully refined skincare for hydrated, radiant-looking skin.</p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <span className="eyebrow text-gold">Explore</span>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="w-fit opacity-80 link-lux">{n.label}</Link>
          ))}
        </div>
        <div className="text-sm">
          <span className="eyebrow text-gold">The House</span>
          <p className="mt-3 opacity-70">Care that celebrates your skin.</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 px-5 py-6 text-center eyebrow opacity-50">© PURETÉ</div>
    </footer>
  );
}
