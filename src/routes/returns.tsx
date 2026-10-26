import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/returns")({
  head: () => ({
    meta: [
      { title: "Return & Refund Policy — PURETÉ" },
      { name: "description", content: "PURETÉ skincare is final sale. How to report a damaged, defective, incorrect, or delayed order." },
      { property: "og:title", content: "Return & Refund Policy — PURETÉ" },
      { property: "og:description", content: "PURETÉ skincare is final sale. How to report an order issue within 48 hours of delivery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Returns,
});

const sections = [
  { t: "All sales are final", d: "Due to the personal-care nature of skincare and for hygiene reasons, all PURETÉ purchases are final sale." },
  { t: "No returns or exchanges", d: "We are unable to accept returns or exchanges for skincare products once an order has been placed." },
  { t: "Review before checkout", d: "We kindly ask that you review your selection, quantities and shipping details carefully before completing your purchase." },
  { t: "Reporting an issue", d: "If your order arrives damaged, defective, incorrect, or has a shipping issue, please contact our customer service team within 48 hours of delivery. Including your order number and photographs helps us assist you quickly." },
  { t: "Our review", d: "PURETÉ will review every reported issue with care and determine an appropriate resolution." },
  { t: "Your legal rights", d: "This policy does not waive any rights or remedies you may have under applicable law." },
];

function Returns() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Return &amp; Refund Policy</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Every PURETÉ formula is final sale.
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
