import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/shipping")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/shipping") }],
    meta: [
      { property: "og:url", content: pageURL("/shipping") },
      { title: "Shipping Policy — PURETÉ" },
      { name: "description", content: "PURETÉ prelaunch shipping policy with owner confirmation required before sales open." },
      { property: "og:title", content: "Shipping Policy — PURETÉ" },
      { property: "og:description", content: "PURETÉ prelaunch shipping policy with owner confirmation required before sales open." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shipping,
});

const sections = [
  { t: "Processing time", d: "OWNER TO CONFIRM — order processing time to be added (for example, the number of business days before an order ships)." },
  { t: "Shipping regions", d: "OWNER TO CONFIRM — the countries or regions PURETÉ ships to are being finalized." },
  { t: "Shipping rates", d: "OWNER TO CONFIRM — shipping rates and any free-shipping threshold to be added." },
  { t: "Delivery estimates", d: "OWNER TO CONFIRM — typical delivery timeframes per region to be added. Delivery estimates are not guarantees." },
  { t: "Order tracking", d: "Checkout, shipping services, order tracking, and shipping confirmation emails are not implemented. OWNER TO CONFIRM — the fulfilment and tracking process before sales open." },
  { t: "Damaged or lost orders", d: "For future sales, damaged, defective, incorrect, or shipping issues should be reported within 48 hours of delivery under the owner’s final-sale policy, subject to applicable legal rights. OWNER TO CONFIRM — support contact and lost-parcel process." },
];

function Shipping() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Shipping Policy</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Shipping is not yet available.
      </p>
      <p className="mt-8 border-y border-border py-4 text-sm leading-relaxed text-foreground">Prelaunch policy — purchasing is unavailable. OWNER TO CONFIRM fields require approval before sales open.</p>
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
    </section>
  );
}
