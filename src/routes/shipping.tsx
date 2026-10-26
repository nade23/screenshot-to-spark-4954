import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/shipping")({
  head: () => ({
    meta: [
      { title: "Shipping Policy — PURETÉ" },
      { name: "description", content: "PURETÉ shipping regions, processing times, rates, and delivery information." },
      { property: "og:title", content: "Shipping Policy — PURETÉ" },
      { property: "og:description", content: "PURETÉ shipping regions, processing times, rates, and delivery information." },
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
  { t: "Order tracking", d: "Once your order ships, you will receive a shipping confirmation email. You can track your order using your order number and email address." },
  { t: "Damaged or lost orders", d: "If your order arrives damaged, defective, or incorrect, please contact us within 48 hours of delivery. See our Return & Refund Policy for details." },
];

function Shipping() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Shipping Policy</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        How your order reaches you.
      </p>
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
