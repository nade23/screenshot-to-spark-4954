import { pageURL } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getProduct } from "@/lib/products";

export const Route = createFileRoute("/story")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/story") }],
    meta: [
      { property: "og:url", content: pageURL("/story") },
      { title: "Our Story — PURETÉ" },
      { name: "description", content: "Care that celebrates your skin. The philosophy behind PURETÉ." },
      { property: "og:title", content: "Our Story — PURETÉ" },
      { property: "og:description", content: "Care that celebrates your skin. The philosophy behind PURETÉ." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Story,
});

function Story() {
  const lotion = getProduct("body-lotion");
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:px-12 md:py-24">
      <p className="eyebrow text-center text-gold">Our Story</p>
      <h1 className="mt-5 text-center text-5xl md:text-7xl">A glow that’s yours.</h1>
      <div className="mt-12 grid items-center gap-10 md:grid-cols-2 md:gap-16">
        {lotion && <img src={lotion.image} alt="PURETÉ Brightening Body Lotion on a marble vanity" width={1122} height={1402} className="w-full" />}
        <div className="space-y-5 leading-relaxed">
          <h2 className="text-3xl">Why I started PURETÉ</h2>
          <p>I wanted a way to talk about uneven skin tone that made one thing clear. You can want a dark spot to fade and still love the color of your skin.</p>
          <p>That distinction is at the heart of PURETÉ. When I say “brightening,” I mean the look of fresh, radiant skin in your own natural shade.</p>
          <p>I also wanted body care to get the same attention we give our faces. That’s why you’ll find care for your hands and body alongside facial oils and creams.</p>
          <p>If you’re wondering where to start, choose one thing you’d like to care for. Maybe it’s the way your skin feels after a shower, or a patch of uneven tone. Start there, with a routine that fits your day.</p>
          <p className="font-serif text-xl italic">Founder, PURETÉ</p>
          <Link to="/shop" search={{}} className="eyebrow link-lux inline-flex min-h-11 items-center">Shop by concern →</Link>
        </div>
      </div>
    </section>
  );
}
