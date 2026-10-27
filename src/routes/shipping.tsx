import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/shipping")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/shipping") }],
    meta: [
      { property: "og:url", content: pageURL("/shipping") },
      { title: "Shipping Policy — PURETÉ" },
      { name: "description", content: "PURETÉ is not accepting orders. Shipping methods, costs, destinations and estimates will be posted before launch." },
      { property: "og:title", content: "Shipping Policy — PURETÉ" },
      { property: "og:description", content: "PURETÉ is not accepting orders. Shipping methods, costs, destinations and estimates will be posted before launch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shipping,
});

const sections = [
  { t: "Current availability", d: "No PURETÉ products are currently available to purchase. All eight products are Coming Soon, and checkout and payments are disabled. There are no current orders to process or ship through this website." },
  { t: "Methods, costs & destinations", d: "Shipping methods, costs and supported destinations will be posted before launch. No carrier, shipping rate, free-shipping offer or delivery region is confirmed by this draft. Policy details to be confirmed before launch." },
  { t: "Processing & delivery estimates", d: "Order processing information and delivery estimates will be published before purchasing becomes available. This page does not promise a dispatch date or delivery timeline." },
  { t: "Tracking & delivery issues", d: "Order tracking and shipping notifications are not currently available. The final policy will explain any tracking options and how delivery issues are handled before orders open. No lost-parcel, replacement or refund outcome is promised by this draft." },
];

function Shipping() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Shipping Policy</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Shipping is not yet available.
      </p>
      <p className="mt-8 border-y border-border py-4 text-sm leading-relaxed text-foreground">Pre-launch draft. No products are currently available to purchase. Policy details to be confirmed before launch.</p>
      <ol className="mt-16 border-t border-border">
        {sections.map((s, i) => (
          <li key={s.t} className="grid gap-3 border-b border-border py-8 md:grid-cols-[4rem_1fr]">
            <span className="font-serif italic text-gold">0{i + 1}</span>
            <div>
              <h2 className="text-2xl">{s.t}</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-foreground/75">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="mt-10 text-2xl">Shipping questions</h2>
      <a href="mailto:support@pureteskin.com" className="mt-3 inline-flex min-h-11 items-center break-all text-[0.95rem] underline underline-offset-4">support@pureteskin.com</a>
    </section>
  );
}
