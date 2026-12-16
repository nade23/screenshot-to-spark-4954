import { useState } from "react";
import { pageURL } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { kits, homepageProducts, type Product } from "@/lib/products";
import { ProductImage } from "@/components/ProductImage";
import { ProductCard } from "@/components/ProductCard";
import { SHOW_KIT_COLLECTIONS } from "@/lib/storefront";
import { KitPurchase } from "@/components/KitPurchase";

export const Route = createFileRoute("/shop/")({
  validateSearch: (search: Record<string, unknown>): { kit?: string } =>
    typeof search["kit"] === "string" ? { kit: search["kit"] } : {},
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/shop") }],
    meta: [
      { property: "og:url", content: pageURL("/shop") },
      { title: "The Collection — PURETÉ" },
      { name: "description", content: "The complete PURETÉ assortment of face and body care." },
      { property: "og:title", content: "The Collection — PURETÉ" },
      { property: "og:description", content: "The complete PURETÉ assortment of face and body care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { kit: requestedKit } = Route.useSearch();
  const kit = requestedKit === "lustra-8-step-brightening" ? "purete-8-step-brightening" : requestedKit;
  const selected = kits.find((entry) => entry.slug === kit);
  if (!SHOW_KIT_COLLECTIONS || (kit !== "all" && !selected))
    return <ShopByConcern />;

  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-12 md:px-12 md:pt-20">
      <header className="text-center">
        <p className="eyebrow text-muted-foreground">PURETÉ</p>
        <h1 className="mt-4 text-5xl leading-none md:text-7xl">The Kit Collection</h1>
        <nav
          aria-label="Filter kits"
          className="mx-auto mt-8 flex flex-wrap justify-center gap-x-4 gap-y-1 border-y border-border sm:gap-x-10"
        >
          {[{ slug: "all", label: "All kits" }, ...kits].map((entry) => {
            const current = kit === entry.slug;
            return (
              <Link
                key={entry.slug}
                to="/shop"
                search={{ kit: entry.slug }}
                resetScroll={false}
                aria-current={current ? "page" : undefined}
                className={
                  "inline-flex min-h-12 items-center border-b-2 text-sm transition-colors " +
                  (current
                    ? "border-primary font-medium text-primary"
                    : "border-transparent text-muted-foreground hover:text-primary")
                }
              >
                {entry.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <div aria-live="polite">
        {(selected ? [selected] : kits).map((entry, kitIndex) => (
          <article
            key={entry.slug}
            aria-labelledby={entry.slug}
            className="border-b border-border py-9 md:py-12"
          >
            {entry.image && (
              <img
                src={entry.image.src}
                alt={entry.image.alt}
                width={entry.image.width}
                height={entry.image.height}
                loading={kitIndex === 0 ? "eager" : "lazy"}
                fetchPriority={kitIndex === 0 ? "high" : "auto"}
                decoding="async"
                className="mx-auto mb-8 h-auto w-full max-w-lg rounded-sm bg-background object-contain md:mb-12"
              />
            )}
            <div className="grid gap-5 md:grid-cols-[2fr_3fr] md:gap-12">
              <div>
                <h2 id={entry.slug} className="mt-3 text-3xl leading-tight md:text-4xl">
                  {entry.title}
                </h2>
                <KitPurchase kit={entry} />
              </div>
              <ol className="divide-y divide-border">
                {entry.items.map(({ name, slug, product }, index) => (
                  <li key={name} className="py-6 first:pt-0">
                    <KitProduct step={index + 1} name={name} slug={slug} product={product} />
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link className="eyebrow link-lux inline-flex min-h-11 items-center" to="/shop" search={{}}>
          Shop all products
        </Link>
      </div>
    </section>
  );
}


// Shows only facts already on the product's own page; missing sections are left out, never filled in.
function KitProduct({ step, name, slug, product }: { step: number; name: string; slug: string | undefined; product: Product | undefined }) {
  const sections = product
    ? ([
        [product.ingredientsLabel ?? "Packaging highlights", product.ingredients],
        ["How to use", product.directions],
        ["Warnings & care", product.disclaimer],
      ] as const).filter((entry): entry is readonly [string, string] => Boolean(entry[1]))
    : [];
  return (
    <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-6">
      <div className="overflow-hidden rounded-sm">{product && <ProductImage product={product} compact />}</div>
      <div className="min-w-0">
        <p className="eyebrow text-muted-foreground">Step {step}</p>
        <h3 className="mt-1 font-serif text-xl leading-tight md:text-2xl">{name}</h3>
        {product && (product.size || product.price) && (
          <p className="mt-1 text-sm text-muted-foreground">{[product.size, product.price].filter(Boolean).join(" · ")}</p>
        )}
        {product?.description && (
          <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        )}
        {sections.map(([label, value]) => (
          <details key={label} className="group mt-3 border-t border-border">
            <summary className="eyebrow flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              {label}
              <span aria-hidden="true" className="text-lg font-light transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="whitespace-pre-line break-words pb-4 text-sm leading-relaxed text-muted-foreground">{value}</p>
          </details>
        ))}
        {slug && (
          <Link className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-primary" to="/shop/$slug" params={{ slug }}>
            View {name}
          </Link>
        )}
      </div>
    </div>
  );
}

const concerns: Record<string, string[]> = {
  Hydration: ["body-lotion", "radiant-day-cream", "night-renewal-cream", "baobab-body-oil"],
  Radiance: ["body-lotion", "radiance-booster-serum", "radiant-day-cream", "glow-sunscreen", "blue-nila-face-scrub"],
  "Uneven-looking tone": ["strong-dark-knuckle-serum", "face-toner", "radiance-booster-serum", "body-lotion", "even-tone-underarm-body-cream"],
  "Body care": homepageProducts.filter((p) => p.category === "body").map((p) => p.slug),
};

const routines = {
  Morning: [
    ["Cleanse", "Start with a gentle face cleanser and pat dry."],
    ["Moisturize", "Choose a daytime moisturizer that suits your skin."],
    ["Protect", "Finish with broad-spectrum sunscreen rated SPF 30 or higher. Follow its label for application and reapplication."],
  ],
  Evening: [
    ["Cleanse", "Remove makeup, sunscreen and the day’s buildup with a gentle cleanser."],
    ["Moisturize", "Finish with a moisturizer suited to your skin. Check the label before choosing a night cream with active ingredients."],
  ],
};

const choice = "min-h-11 rounded-full border border-primary px-4 text-sm transition-colors hover:bg-primary/10 aria-pressed:bg-primary aria-pressed:text-primary-foreground";

function ShopByConcern() {
  const [filter, setFilter] = useState("All products");
  const [time, setTime] = useState<keyof typeof routines>("Morning");
  const items = homepageProducts.filter((p) => !concerns[filter] || concerns[filter].includes(p.slug));
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-28 pt-12 md:px-12 md:pt-20">
      <header className="text-center">
        <p className="eyebrow text-gold">The collection</p>
        <h1 className="mt-4 text-4xl md:text-6xl">Shop by concern</h1>
        <details className="mx-auto my-6 max-w-2xl">
          <summary className="cursor-pointer py-3 underline underline-offset-4">Build a morning or evening routine</summary>
          <div className="border-y border-border py-6">
            <h2 className="text-3xl">Start with the basics</h2>
            <div className="my-5 flex justify-center gap-3">
              {(["Morning", "Evening"] as const).map((label) => (
                <button key={label} className={choice} aria-pressed={time === label} onClick={() => setTime(label)}>{label}</button>
              ))}
            </div>
            <ol className="list-decimal space-y-4 pl-6 text-left" aria-live="polite">
              {routines[time].map(([title, body]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <p>{body}</p>
                  {title === "Moisturize" && (
                    <Link className="underline underline-offset-4" to="/shop/$slug" params={{ slug: time === "Morning" ? "radiant-day-cream" : "night-renewal-cream" }}>
                      Explore {time === "Morning" ? "Radiant Day Cream" : "Night Renewal Cream"}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-left text-sm text-muted-foreground">These are general steps. Check the label for product-specific instructions. If the directions are missing or unclear, <Link to="/contact" className="underline">ask us before use</Link>.</p>
          </div>
        </details>
        <div role="group" aria-label="Filter products by concern" className="flex flex-wrap justify-center gap-2">
          {["All products", ...Object.keys(concerns)].map((label) => (
            <button key={label} className={choice} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
          ))}
        </div>
      </header>
      <p className="eyebrow my-7 border-y border-border py-4 text-center text-muted-foreground" aria-live="polite">{filter} · {items.length} products</p>
      <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-20 lg:grid-cols-4">
        {items.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}
