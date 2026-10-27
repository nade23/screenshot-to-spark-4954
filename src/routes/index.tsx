import { websiteSchema, pageURL } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import texture from "@/assets/texture.jpg";
import philosophyPortrait from "@/assets/philosophy-portrait.jpg.asset.json";
import radiantTrio from "@/assets/radiant-trio.png.asset.json";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { HeroMedia } from "@/components/HeroMedia";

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
        <div className="absolute inset-0 px-6 pb-5 pt-6 text-center md:inset-y-0 md:right-auto md:flex md:w-[46%] md:items-center md:px-0 md:pb-0 md:pl-[6vw] md:pt-0 md:text-left">
          <div className="flex h-full flex-col justify-between fade-up md:block md:h-auto">
            <div>
            <p className="eyebrow text-primary md:text-gold">Maison de soin</p>
            <h1 className="mt-3 text-[2.25rem] leading-[1] md:mt-5 md:text-[5.2rem]">
              Beauty, in its <br />
              <em className="italic">purest</em> form.
            </h1>
            <p className="mx-auto mt-3 max-w-[19rem] text-[0.875rem] leading-snug text-foreground/75 md:mx-0 md:mt-6 md:max-w-sm md:text-base md:leading-relaxed">
              Thoughtfully refined skincare for hydrated, radiant-looking skin.
            </p>
            </div>
            <div className="flex flex-col items-center gap-2 md:mt-9 md:items-start md:gap-3 xl:flex-row">
              <Button asChild variant="luxury" size="luxury"><Link to="/shop">Shop the Collection</Link></Button>
              <Button asChild variant="luxuryOutline" size="luxury" className="bg-background/90 md:bg-transparent"><Link to="/story">Our Philosophy</Link></Button>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="border-y border-border bg-paper">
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
          <p className="mx-auto mt-5 max-w-sm text-[0.95rem] text-muted-foreground">The complete PURETÉ collection for face and body.</p>
          <nav aria-label="Product categories" className="mt-8 flex items-center justify-center gap-8 eyebrow">
            <Link to="/shop" className="link-lux border-b border-gold pb-2 text-primary">Shop All</Link>
          </nav>
        </div>
        <div className="mx-auto mt-10 grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-10 px-5 md:mt-14 md:grid-cols-4 md:gap-x-8 md:gap-y-16 md:px-12">
          {products.map((p, i) => (
            <div key={p.slug} className="min-w-0">
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Button asChild variant="luxuryOutline" size="luxury"><Link to="/shop">View the full collection</Link></Button>
        </div>
      </section>

      {/* TEXTURE */}
      <section className="relative">
        <img src={texture} alt="Golden serum drop and ivory cream texture" loading="lazy" width={1600} height={1008} className="h-[70vh] min-h-[440px] w-full object-cover" />
        <div className="absolute inset-0 flex items-end justify-center pb-14 md:items-center md:pb-0">
          <div className="mx-6 max-w-lg bg-background/90 px-8 py-10 text-center backdrop-blur-sm md:px-14 md:py-14">
            <p className="eyebrow text-gold">The Texture</p>
            <p className="mt-4 font-serif text-[1.9rem] leading-tight md:text-[2.6rem]">Weightless to the touch. Luminous by nature.</p>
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
              src={radiantTrio.url}
              alt="Three women with diverse skin tones featured in the PURETÉ inclusive skincare campaign."
              width={1536}
              height={1024}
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
