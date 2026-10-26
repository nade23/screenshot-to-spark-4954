import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, ShoppingBag, X } from "lucide-react";
import { useBag } from "@/lib/bag";

const nav = [
  { to: "/shop", label: "Shop All" },
  { to: "/face", label: "Face" },
  { to: "/body", label: "Body" },
  { to: "/story", label: "Our Story" },
] as const;

export function SiteHeader() {
  const { count } = useBag();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <div className="bg-primary py-2.5 text-center text-primary-foreground">
        <p className="eyebrow text-[0.6rem] opacity-90">Skincare for radiant, even-looking skin</p>
      </div>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-5 md:h-[76px] md:px-12">
          <div className="flex items-center gap-10">
            <button className="flex flex-col gap-[5px] md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
              <span className="block h-px w-6 bg-foreground" />
              <span className="block h-px w-4 bg-foreground" />
            </button>
            <nav className="hidden items-center gap-9 md:flex">
              {nav.map((n) => (
                <Link key={n.to} to={n.to} className="eyebrow link-lux" activeProps={{ className: "text-primary" }}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <Link to="/" className="font-serif text-[1.55rem] leading-none tracking-[0.32em] md:text-[1.9rem]" aria-label="PURETÉ home">
            PURETÉ
          </Link>
          <div className="flex items-center justify-end gap-6">
            <button aria-label="Search" className="hidden transition-opacity hover:opacity-60 md:block">
              <Search className="h-[17px] w-[17px]" strokeWidth={1.1} />
            </button>
            <button aria-label="Shopping bag" className="relative flex items-center gap-2 transition-opacity hover:opacity-60">
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.1} />
              <span className="eyebrow hidden md:inline">Bag</span>
              {count > 0 && <span className="eyebrow text-gold">({count})</span>}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background fade-in md:hidden">
          <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-5">
            <button aria-label="Close menu" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" strokeWidth={1} />
            </button>
            <span className="font-serif text-[1.55rem] tracking-[0.32em]">PURETÉ</span>
            <span />
          </div>
          <nav className="flex flex-1 flex-col justify-center px-8">
            {nav.map((n, i) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-border py-6 font-serif text-[2.4rem] leading-none fade-up"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                {n.label}
                <span className="eyebrow text-gold">0{i + 1}</span>
              </Link>
            ))}
          </nav>
          <p className="px-8 pb-10 font-serif text-lg italic text-muted-foreground">Beauty, in its purest form.</p>
        </div>
      )}
    </>
  );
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
              <Link key={n.to} to={n.to} className="w-fit text-sm opacity-80 link-lux">{n.label}</Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className="eyebrow mb-2 text-gold">The House</span>
            <p className="text-sm opacity-70">Care that celebrates your skin.</p>
            <Link to="/faq" className="w-fit text-sm opacity-80 link-lux">FAQ</Link>
            <Link to="/contact" className="w-fit text-sm opacity-80 link-lux">Contact</Link>
            <Link to="/shipping" className="w-fit text-sm opacity-80 link-lux">Shipping Policy</Link>
            <Link to="/returns" className="w-fit text-sm opacity-80 link-lux">Return &amp; Refund Policy</Link>
            <Link to="/privacy" className="w-fit text-sm opacity-80 link-lux">Privacy Policy</Link>
            <Link to="/terms" className="w-fit text-sm opacity-80 link-lux">Terms of Service</Link>
            <Link to="/disclaimer" className="w-fit text-sm opacity-80 link-lux">Product Disclaimer</Link>
          </div>
        </div>
        <p className="mt-24 select-none text-center font-serif text-[22vw] leading-[0.8] tracking-[0.08em] opacity-[0.08] md:text-[15vw]">PURETÉ</p>
        <div className="mt-8 flex justify-between border-t border-primary-foreground/15 pt-6 eyebrow text-[0.6rem] opacity-60">
          <span>© PURETÉ</span>
          <span>Maison de soin</span>
        </div>
      </div>
    </footer>
  );
}
