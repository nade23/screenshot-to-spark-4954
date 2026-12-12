import { websiteSchema, pageURL } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import philosophyPortrait from "@/assets/philosophy-portrait.jpg.asset.json";
import { products, featuredProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { HeroMedia } from "@/components/HeroMedia";
import { ProductImage } from "@/components/ProductImage";
import { CustomerReviews } from "@/components/CustomerReviews";
import collectionFilm from "@/assets/home/collection-film.mp4.asset.json";
import facialScrubPortrait from "@/assets/home/facial-scrub-portrait.webp.asset.json";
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

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative" aria-label="PURETÉ skincare">
        <HeroMedia />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-14 text-center text-primary-foreground md:pb-24">
          <div className="mx-auto flex max-w-2xl flex-col items-center fade-up">
            <div>
            <p className="eyebrow text-gold">Maison de soin</p>
            <h1 className="mt-3 text-[2.25rem] leading-[1] text-primary-foreground md:mt-4 md:text-[4.5rem]">
              Beauty, in its <em className="italic">purest</em> form.
            </h1>
            <p className="mx-auto mt-3 max-w-[19rem] text-[0.875rem] leading-snug text-primary-foreground/85 md:mt-5 md:max-w-md md:text-base md:leading-relaxed">
              Thoughtfully refined skincare for hydrated, radiant-looking skin.
            </p>
            </div>
            <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center md:gap-3">
              <Button asChild variant="luxury" size="luxury"><Link to="/shop">Shop the Collection</Link></Button>
              <Button asChild variant="luxuryOutline" size="luxury" className="border-primary-foreground/70 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"><Link to="/story">Our Philosophy</Link></Button>
            </div>
          </div>
        </div>
      </section>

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
          <p className="mx-auto mt-5 max-w-sm text-[0.95rem] text-muted-foreground">Explore all eight PURETÉ products.</p>
          <nav aria-label="Product categories" className="mt-8 flex items-center justify-center gap-8 eyebrow">
            <Link to="/shop" className="link-lux border-b border-gold pb-2 text-primary">Shop All</Link>
          </nav>
        </div>
        <div className="mx-auto mt-10 grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-10 px-5 md:mt-14 md:grid-cols-4 md:gap-x-8 md:gap-y-16 md:px-12">
          {products.map((p) => (
            <div key={p.slug} className="min-w-0">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Button asChild variant="luxuryOutline" size="luxury"><Link to="/shop">View the full collection</Link></Button>
        </div>
      </section>

      {/* FEATURED — grouped with the uploaded film after the collection */}
      <section aria-label="Featured products" className="relative isolate bg-primary">
        <div className="relative">
        <video
          aria-label="PURETÉ skincare film"
          controls
          playsInline
          preload="none"
          poster={collectionPoster.url}
          width={1920}
          height={1080}
          className="aspect-[4/5] w-full object-cover md:aspect-video"
        >
          <source src={collectionFilm.url} type="video/mp4" />
          Your browser does not support this video.
        </video>
        <ul className="absolute inset-x-0 bottom-16 md:bottom-20 z-10 mx-auto flex max-w-[1440px] snap-x gap-3 overflow-x-auto px-5 pb-2 md:justify-center md:gap-5 md:overflow-visible md:px-12">
          {featuredProducts.map((p) => (
            <li key={p.slug} className="w-[78%] shrink-0 snap-center sm:w-[300px]">
              <Link to="/shop/$slug" params={{ slug: p.slug }} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-3 border border-gold/30 bg-background/95 p-3 shadow-xl backdrop-blur-sm">
                <span aria-hidden="true"><ProductImage product={p} compact /></span>
                <span className="min-w-0">
                  <span className="block font-serif text-lg leading-snug">{p.name}</span>
                  <span className="mt-1 block text-xs underline underline-offset-4">Discover</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        </div>
        <img
          src={facialScrubPortrait.url}
          alt="Smiling woman with a foaming facial scrub on her face."
          width={1780}
          height={738}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover md:aspect-[1780/738]"
        />
      </section>

      <CustomerReviews />

      {/* PRELAUNCH — no unapproved formula imagery */}
      <section className="relative h-[70vh] min-h-[440px] bg-paper">
        <div className="absolute inset-0 flex items-end justify-center pb-14 md:items-center md:pb-0">
          <div className="mx-6 max-w-lg bg-background/90 px-8 py-10 text-center backdrop-blur-sm md:px-14 md:py-14">
            <p className="eyebrow text-gold">The Collection</p>
            <p className="mt-4 font-serif text-[1.9rem] leading-tight md:text-[2.6rem]">Eight essentials</p>
          </div>
        </div>
      </section>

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
