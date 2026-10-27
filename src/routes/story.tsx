import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { CampaignImagePlaceholder } from "@/components/CampaignImagePlaceholder";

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
  return (
    <>
      <section className="mx-auto max-w-4xl px-5 pb-16 pt-20 text-center md:pt-32">
        <p className="eyebrow text-gold fade-up">Our Story</p>
        <h1 className="mt-6 text-5xl leading-[1.05] md:text-7xl fade-up">Care that celebrates <em className="italic text-primary">your skin.</em></h1>
      </section>
      <section className="mx-auto max-w-6xl px-5 md:px-10">
        <CampaignImagePlaceholder label="Our Story portrait" casting="One large natural beauty editorial portrait alongside the brand philosophy" className="aspect-[4/5] w-full md:aspect-[16/9]" />
      </section>
      <section className="mx-auto max-w-2xl space-y-8 px-5 py-24 text-lg text-foreground/80 md:py-32">
        <p>PURETÉ believes skincare should celebrate your natural beauty.</p>
        <p>Our approach brings together thoughtful skincare essentials designed to support hydration, softness, and the appearance of radiant, healthy-looking skin.</p>
        <p className="border-l border-gold pl-6 font-serif text-3xl italic leading-snug text-primary">Beauty is not about changing who you are. It is about caring for the skin you are in.</p>
      </section>
    </>
  );
}
