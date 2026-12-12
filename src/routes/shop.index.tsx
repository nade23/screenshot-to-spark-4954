import { pageURL } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { kits, products } from "@/lib/products";
import { Collection } from "@/components/ProductCard";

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
  const { kit } = Route.useSearch();
  const selected = kits.find((entry) => entry.slug === kit);
  if (kit !== "all" && !selected)
    return (
      <Collection
        eyebrow="Shop"
        title="The Collection"
        intro="Considered essentials for hydrated, radiant, even-looking skin."
        items={products}
      />
    );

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
        {(selected ? [selected] : kits).map((entry) => (
          <article
            key={entry.slug}
            aria-labelledby={entry.slug}
            className="grid gap-5 border-b border-border py-9 md:grid-cols-[2fr_3fr] md:gap-12 md:py-12"
          >
            <div>
              <p className="eyebrow text-muted-foreground">{entry.items.length} products</p>
              <h2 id={entry.slug} className="mt-3 text-3xl leading-tight md:text-4xl">
                {entry.title}
              </h2>
            </div>
            <ul className="divide-y divide-border text-[0.95rem]">
              {entry.items.map(({ name, slug }) => (
                <li key={name}>
                  {slug ? (
                    <Link
                      className="flex min-h-11 items-center justify-between gap-3 py-2 hover:underline underline-offset-4"
                      to="/shop/$slug"
                      params={{ slug }}
                    >
                      {name}
                      <span aria-hidden="true" className="text-lg text-primary">
                        →
                      </span>
                    </Link>
                  ) : (
                    <span className="flex min-h-11 items-center py-2">{name}</span>
                  )}
                </li>
              ))}
            </ul>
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
