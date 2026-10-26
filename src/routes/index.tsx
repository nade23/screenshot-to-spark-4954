import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import story from "@/assets/story.jpg";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PURETÉ — Beauty, in its purest form" },
      { name: "description", content: "Thoughtfully refined skincare for hydrated, radiant-looking skin." },
      { property: "og:title", content: "PURETÉ — Beauty, in its purest form" },
      { property: "og:description", content: "Thoughtfully refined skincare for hydrated, radiant-looking skin." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative">
        <div className="relative h-[78vh] min-h-[520px] overflow-hidden md:h-[88vh]">
          <img src={hero} alt="PURETÉ serum and essence on ivory stone in soft light" width={1600} height={1104} className="absolute inset-0 h-full w-full object-cover object-[60%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent md:via-background/20" />
          <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-14 md:items-center md:px-10 md:pb-0">
            <div className="max-w-lg fade-up">
              <p className="eyebrow text-primary">Maison de soin</p>
              <h1 className="mt-5 text-5xl leading-[1.02] md:text-7xl">Beauty, in its <em className="italic text-primary">purest</em> form.</h1>
              <p className="mt-6 max-w-sm text-base text-foreground/80">Thoughtfully refined skincare for hydrated, radiant-looking skin.</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link to="/shop" className="btn-lux">Discover the collection</Link>
                <Link to="/story" className="btn-ghost-lux">Our philosophy</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-gold">The Collection</p>
              <h2 className="mt-4 text-4xl md:text-5xl">Curated essentials</h2>
            </div>
            <Link to="/shop" className="eyebrow link-lux w-fit">View all</Link>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:gap-20 md:px-10 md:py-32">
        <div className="overflow-hidden">
          <img src={story} alt="Portrait with luminous, hydrated skin in soft light" loading="lazy" width={1024} height={1280} className="aspect-[4/5] w-full object-cover img-zoom hover:scale-[1.03]" />
        </div>
        <div className="max-w-md">
          <p className="eyebrow text-gold">Our Philosophy</p>
          <h2 className="mt-5 text-4xl leading-tight md:text-5xl">Care that celebrates your skin.</h2>
          <div className="mt-8 space-y-5 text-foreground/80">
            <p>PURETÉ believes skincare should celebrate your natural beauty.</p>
            <p>Our approach brings together thoughtful skincare essentials designed to support hydration, softness, and the appearance of radiant, healthy-looking skin.</p>
            <p className="font-serif text-2xl italic text-primary">Beauty is not about changing who you are. It is about caring for the skin you are in.</p>
          </div>
          <Link to="/story" className="mt-10 inline-block eyebrow link-lux">Read our story</Link>
        </div>
      </section>
    </>
  );
}
