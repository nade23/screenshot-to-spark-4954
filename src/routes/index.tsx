import { createFileRoute, Link } from "@tanstack/react-router";
import heroWide from "@/assets/hero-wide.jpg";
import heroPortrait from "@/assets/hero-portrait.jpg";
import texture from "@/assets/texture.jpg";
import ritual from "@/assets/ritual.jpg";
import story from "@/assets/story.jpg";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PURETÉ — Beauty, in its purest form" },
      { name: "description", content: "Luxury skincare for hydrated, radiant, even-looking skin." },
      { property: "og:title", content: "PURETÉ — Beauty, in its purest form" },
      { property: "og:description", content: "Luxury skincare for hydrated, radiant, even-looking skin." },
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
      <section className="relative">
        <picture>
          <source media="(min-width: 768px)" srcSet={heroWide} />
          <img
            src={heroPortrait}
            alt="PURETÉ serum on travertine stone in soft morning light"
            width={1088}
            height={1360}
            className="aspect-[4/5] w-full object-cover md:aspect-auto md:h-[calc(100vh-110px)] md:min-h-[620px]"
          />
        </picture>
        <div className="px-6 pb-16 pt-10 text-center md:absolute md:inset-y-0 md:left-0 md:flex md:w-[46%] md:items-center md:px-0 md:pb-0 md:pl-[6vw] md:pt-0 md:text-left">
          <div className="fade-up">
            <p className="eyebrow text-gold">Maison de soin</p>
            <h1 className="mt-5 text-[2.85rem] leading-[1] md:text-[5.2rem]">
              Beauty, in its <br className="hidden md:block" />
              <em className="italic">purest</em> form.
            </h1>
            <p className="mx-auto mt-6 max-w-[19rem] text-[0.95rem] leading-relaxed text-foreground/75 md:mx-0 md:max-w-sm md:text-base">
              Thoughtfully refined skincare for hydrated, radiant-looking skin.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link to="/shop" className="btn-lux">Discover the collection</Link>
              <Link to="/story" className="btn-ghost-lux">Our philosophy</Link>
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
      <section className="py-24 md:py-36">
        <div className="mx-auto max-w-[1440px] px-6 text-center md:px-12">
          <p className="eyebrow text-gold">The Collection</p>
          <h2 className="mt-5 text-[2.4rem] leading-tight md:text-6xl">Curated essentials</h2>
          <p className="mx-auto mt-5 max-w-sm text-[0.95rem] text-muted-foreground">Four considered formulas, designed to work beautifully alone or together.</p>
        </div>
        <div className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-auto md:grid md:max-w-[1440px] md:grid-cols-4 md:gap-8 md:overflow-visible md:px-12">
          {products.slice(0, 4).map((p, i) => (
            <div key={p.slug} className="w-[72%] shrink-0 snap-start md:w-auto">
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/shop" className="btn-ghost-lux">View the full collection</Link>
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
          <img src={story} alt="Portrait with luminous, hydrated skin in soft light" loading="lazy" width={1024} height={1280} className="aspect-[4/5] w-full object-cover" />
          <img src={ritual} alt="A drop of serum falling into an open palm" loading="lazy" width={1024} height={1280} className="absolute -bottom-10 -right-2 hidden aspect-[4/5] w-[42%] border-[10px] border-background object-cover md:block" />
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
        <img src={ritual} alt="A drop of serum falling into an open palm" loading="lazy" width={1024} height={1280} className="aspect-[4/5] w-full object-cover md:aspect-auto md:h-full" />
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
