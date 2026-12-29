import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { websiteSchema, pageURL } from "@/lib/seo";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import philosophyPortrait from "@/assets/philosophy-portrait.jpg.asset.json";
import { homepageProducts, featuredProducts, getProduct, kits } from "@/lib/products";
import { useBag } from "@/lib/bag";
import { shopifyProductIds, shopifyProductsOptions, elixirVariant } from "@/lib/shopify";
import { SHOW_KIT_COLLECTIONS } from "@/lib/storefront";
import { KitPurchase } from "@/components/KitPurchase";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { HeroMedia } from "@/components/HeroMedia";
import { ProductImage } from "@/components/ProductImage";
import { CollectionFilm } from "@/components/CollectionFilm";
import { CustomerReviews } from "@/components/CustomerReviews";
import { VideoProductRow } from "@/components/VideoProductRow";
import { ShoppablePhoto } from "@/components/ShoppablePhoto";
import collectionFilm from "@/assets/home/collection-film.mp4.asset.json";
import collectionPoster from "@/assets/home/collection-film-poster.jpg.asset.json";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    scripts: [{ type: "application/ld+json", children: JSON.stringify(websiteSchema) }],
    links: [{ rel: "canonical", href: pageURL("/") }],
    meta: [
      { property: "og:url", content: pageURL("/") },
      { title: "PURETÉ — Beauty, in its purest form" },
      { name: "description", content: "Luxury skincare for hydrated, radiant, even-looking skin." },
      { property: "og:title", content: "PURETÉ — Beauty, in its purest form" },
      { property: "og:description", content: "Luxury skincare for hydrated, radiant, even-looking skin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillars = [
  { n: "I", t: "Hydration", d: "Essentials that help skin feel supple, soft and comfortable." },
  { n: "II", t: "Radiance", d: "A considered ritual for a luminous, healthy-looking glow." },
  { n: "III", t: "Even tone", d: "Care for the appearance of dark spots and uneven skin tone." },
];

const botanicalElixir = getProduct("purete-botanical-elixir");

function BotanicalElixirFeature() {
  const { add, canAdd, busy, error } = useBag();
  const catalog = useQuery(shopifyProductsOptions());
  const hydrated = useHydrated();
  const [added, setAdded] = useState(false);
  if (!botanicalElixir) return null;

  const remote = catalog.data?.find((item) => item.id === shopifyProductIds[botanicalElixir.slug]);
  const variant = elixirVariant(remote?.variants.nodes ?? []);
  const amount = Number(variant?.price.amount);
  const livePrice = hydrated && variant?.price.currencyCode === "USD" && Number.isFinite(amount) && amount > 0
    ? `$${amount.toFixed(2)}`
    : null;
  const purchasable = canAdd(botanicalElixir);

  async function addToBag() {
    if (!botanicalElixir || !canAdd(botanicalElixir)) return;
    if (await add(botanicalElixir.slug, 1)) setAdded(true);
  }

  return (
    <section id="botanical-elixir" aria-labelledby="elixir-title" className="relative isolate mt-10 overflow-hidden bg-[#f6eadf] text-[#183523] md:mt-16">
      <img src="/purete-elixir.png" alt="PURETÉ Botanical Elixir in a frosted glass dropper bottle" width="1536" height="1024" loading="lazy" className="aspect-square w-full object-cover object-right lg:absolute lg:inset-0 lg:-z-10 lg:h-full lg:object-cover lg:object-center lg:aspect-auto" />
      <div className="flex flex-col items-start px-7 py-10 lg:min-h-[66.67vw] lg:w-[56%] md:justify-center md:px-[6vw]">
        <p className="text-xs uppercase tracking-[0.22em]">PURETÉ body care</p>
        <h2 id="elixir-title" className="mt-4 font-serif text-4xl lg:text-6xl">Botanical Elixir</h2>
        <p className="mt-4 max-w-md leading-relaxed">Four botanicals in one body oil. Discover a blend of coconut oil, babchi, barberry root bark and black seed.</p>
        <p className="mt-5">4 fl oz (118 mL) · {livePrice ?? (!hydrated || catalog.isPending ? "Loading price…" : "Price unavailable")}</p>
        {livePrice === "$89.99" && <p className="mt-2 text-sm">Introductory price for the first 50 bottles · Regular $99.99</p>}
        <Button
          variant="luxury"
          size="luxury"
          className="mt-6"
          disabled={!purchasable || busy}
          aria-label="Add PURETÉ Botanical Elixir to bag"
          onClick={() => void addToBag()}
        >
          {busy ? "Updating bag…" : added ? "Added to your bag" : purchasable ? "Add to bag" : "Not available yet"}
        </Button>
        {error && <p role="alert" className="mt-4 max-w-md text-sm leading-relaxed">{error}</p>}
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative" aria-label="PURETÉ skincare">
        <HeroMedia />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-14 text-center text-primary-foreground md:pb-24">
          <div className="mx-auto flex max-w-2xl flex-col items-center fade-up">
            <div>
            <p className="eyebrow text-primary-foreground md:text-gold [text-shadow:0_1px_6px_rgb(0_0_0/0.55)]">Maison de soin</p>
            <h1 className="mt-3 text-[2.25rem] leading-[1] text-primary-foreground md:mt-4 md:text-[4.5rem]">
              Beauty, in its <em className="italic">purest</em> form.
            </h1>
            <p className="mx-auto mt-3 max-w-[19rem] text-[0.875rem] leading-snug text-primary-foreground/85 md:mt-5 md:max-w-md md:text-base md:leading-relaxed">
              Thoughtfully refined skincare for hydrated, radiant-looking skin.
            </p>
            </div>
            <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center md:gap-3">
              <Button asChild variant="luxury" size="luxury"><Link to="/shop">Shop the Collection</Link></Button>
              <Button asChild variant="luxuryOutline" size="luxury" className="border-primary-foreground bg-primary/40 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground hover:text-primary"><Link to="/story">Our Philosophy</Link></Button>
            </div>
          </div>
        </div>
      </section>

      <BotanicalElixirFeature />

      {/* PILLARS */}
      <section className="mt-10 border-y border-border bg-paper md:mt-16">
        <div className="mx-auto grid max-w-[1440px] divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {pillars.map((p) => (
            <div key={p.n} className="px-8 py-12 text-center md:px-12 md:py-16">
              <span className="font-serif text-lg italic text-gold">{p.n}</span>
              <h2 className="mt-3 text-[1.75rem]">{p.t}</h2>
              <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COLLECTION */}
      <section className="py-16 md:py-28" aria-label="The PURETÉ collection">
        <div className="mx-auto max-w-[1440px] px-6 text-center md:px-12">
          <p className="eyebrow text-gold">The Collection</p>
          <h2 className="mt-5 text-[2.4rem] leading-tight md:text-6xl">Curated essentials</h2>
          <p className="mx-auto mt-5 max-w-sm text-[0.95rem] text-muted-foreground">Explore the PURETÉ collection.</p>
          <nav aria-label="Product categories" className="mt-8 flex items-center justify-center gap-8 eyebrow">
            <Link to="/shop" className="link-lux border-b border-gold pb-2 text-primary">Shop All</Link>
          </nav>
        </div>
        <div className="mx-auto mt-10 grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-10 px-5 md:mt-14 md:grid-cols-3 lg:grid-cols-4 md:gap-x-8 md:gap-y-16 md:px-12">
          {homepageProducts.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="mt-14 text-center">
          <Button asChild variant="luxuryOutline" size="luxury"><Link to="/shop">View the full collection</Link></Button>
        </div>
      </section>

      {/* FEATURED — grouped with the uploaded film after the collection */}
      <section aria-label="Featured products" className="relative isolate bg-background">
        <div className="mx-auto max-w-[1440px] px-3 py-3 md:px-12 md:py-8">
        <CollectionFilm src={collectionFilm.url} poster={collectionPoster.url}>
        <ul className="absolute inset-x-0 -bottom-2 flex snap-x gap-2 overflow-x-auto px-3 md:-bottom-3 md:justify-center md:gap-4">
          {featuredProducts.map((p) => (
            <li key={p.slug} className="w-44 shrink-0 snap-start md:w-56 lg:w-80">
              <Link to="/shop/$slug" params={{ slug: p.slug }} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2.5 rounded-md bg-background/95 p-2.5 shadow-lg md:grid-cols-[4rem_minmax(0,1fr)] lg:grid-cols-[4.5rem_minmax(0,1fr)] lg:gap-3 lg:p-3">
                <span aria-hidden="true"><ProductImage product={p} compact /></span>
                <span className="min-w-0">
                  <span className="block font-serif text-base leading-tight md:text-lg lg:text-xl">{p.name}</span>
                  <span className="mt-0.5 block text-xs underline underline-offset-4 lg:text-sm">Discover</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        </CollectionFilm>
        </div>
        {SHOW_KIT_COLLECTIONS && <section id="collections" aria-labelledby="collections-heading" className="scroll-mt-24 bg-primary py-14 text-primary-foreground md:py-20">
          <div className="mx-auto max-w-[1200px] px-5 md:px-12">
            <div className="text-center">
              <p className="eyebrow text-gold">PURETÉ Collections</p>
              <h2 id="collections-heading" className="mt-4 text-4xl leading-tight md:text-6xl">Find your ritual</h2>
            </div>
            <div className="mt-10 grid items-start gap-x-12 gap-y-8 md:grid-cols-2">
              {kits.map((kit) => (
                <details key={kit.slug} className="group border-t border-primary-foreground/25">
                  <summary className="cursor-pointer list-none py-6 [&::-webkit-details-marker]:hidden">
                    {kit.image && (
                      <img
                        src={kit.image.src}
                        alt={kit.image.alt}
                        width={kit.image.width}
                        height={kit.image.height}
                        loading="lazy"
                        decoding="async"
                        className="mb-6 h-auto w-full rounded-sm object-contain"
                      />
                    )}
                    <span className="flex items-center justify-between gap-4">
                    <span>
                      <span className="mt-2 block font-serif text-2xl leading-tight md:text-3xl">{kit.title}</span>
                    </span>
                    <span aria-hidden="true" className="text-3xl font-light text-gold transition-transform group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <KitPurchase kit={kit} onDark />
                  <ul className="space-y-3 pb-7 pt-6 text-sm leading-relaxed">
                    {kit.items.map((item) => (
                      <li key={item.name}>
                        {item.slug ? (
                          <Link to="/shop/$slug" params={{ slug: item.slug }} className="underline decoration-gold/60 underline-offset-4 hover:text-gold">
                            {item.name}
                          </Link>
                        ) : item.name}
                      </li>
                    ))}
                    <li className="pt-2">
                      <Link to="/shop" search={{ kit: kit.slug }} className="eyebrow text-gold underline underline-offset-4">
                        See details and how to use
                      </Link>
                    </li>
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </section>}

        <ShoppablePhoto />
      </section>

      <VideoProductRow />
      <CustomerReviews />

      {/* STORY */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 py-24 md:grid-cols-2 md:gap-24 md:px-12 md:py-36">
        <div className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-3 border border-gold/40 md:-inset-5" />
          <img
            src={philosophyPortrait.url}
            alt="Woman with naturally radiant skin resting her hand against her cheek in warm natural sunlight."
            width={1208}
            height={1302}
            loading="lazy"
            decoding="async"
            className="relative h-auto w-full object-cover object-center shadow-xl"
          />
        </div>
        <div className="max-w-md md:pl-6">
          <p className="eyebrow text-gold">Our Philosophy</p>
          <h2 className="mt-5 text-[2.5rem] leading-[1.05] md:text-[3.6rem]">Care that celebrates your skin.</h2>
          <div className="mt-8 space-y-5 text-[0.95rem] leading-relaxed text-foreground/75">
            <p>PURETÉ believes skincare should celebrate your natural beauty.</p>
            <p>Our approach brings together thoughtful skincare essentials designed to support hydration, softness, and the appearance of radiant, healthy-looking skin.</p>
          </div>
          <p className="mt-10 border-l border-gold pl-6 font-serif text-[1.6rem] italic leading-snug text-primary">
            Beauty is not about changing who you are. It is about caring for the skin you are in.
          </p>
          <Link to="/story" className="mt-10 inline-block eyebrow link-lux">Read our story</Link>
        </div>
      </section>

      {/* RITUAL */}
      <section className="bg-primary text-primary-foreground md:grid md:grid-cols-2">
        <div className="self-center px-6 py-14 md:px-12 md:py-20">
          <div className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-3 border border-gold/40 md:-inset-4" />
            <img
              src="/products/purete-baobab-body-oil-02-application.webp"
              alt="Woman applying PURETÉ Baobab Body Oil to her arm."
              width={1122}
              height={1402}
              loading="lazy"
              decoding="async"
              className="relative h-auto w-full object-contain shadow-xl"
            />
          </div>
        </div>
        <div className="flex items-center px-6 py-20 md:px-20">
          <div className="max-w-md">
            <p className="eyebrow text-gold">The Ritual</p>
            <h2 className="mt-5 text-[2.4rem] leading-[1.05] md:text-[3.4rem]">A quiet moment, morning and night.</h2>
            <ol className="mt-10 space-y-6">
              {["Cleanse", "Treat", "Nourish"].map((s, i) => (
                <li key={s} className="flex items-baseline gap-6 border-b border-primary-foreground/15 pb-6">
                  <span className="font-serif italic text-gold">0{i + 1}</span>
                  <span className="font-serif text-2xl">{s}</span>
                </li>
              ))}
            </ol>
            <Link to="/shop" className="mt-12 inline-flex btn-lux-light">Shop the ritual</Link>
          </div>
        </div>
      </section>
    </>
  );
}
