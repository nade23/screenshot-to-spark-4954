import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — PURETÉ" },
      { name: "description", content: "Answers to common questions about PURETÉ skincare, orders, and shipping." },
      { property: "og:title", content: "FAQ — PURETÉ" },
      { property: "og:description", content: "Answers to common questions about PURETÉ skincare, orders, and shipping." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faq,
});

const sections = [
  { t: "When will products be available?", d: "PURETÉ products are currently marked “Coming soon” while final details are confirmed. Join us on the Contact page to be notified." },
  { t: "Are all sales final?", d: "Yes. Due to the personal-care nature of skincare, all purchases are final sale. Please see our Return & Refund Policy for how to report a damaged, defective, or incorrect order within 48 hours of delivery." },
  { t: "Where do you ship?", d: "OWNER TO CONFIRM — shipping regions and rates are being finalized. See the Shipping Policy page for the latest information." },
  { t: "How long does delivery take?", d: "OWNER TO CONFIRM — processing and delivery timeframes are being finalized." },
  { t: "How do I track my order?", d: "Once checkout is available, you will be able to track an order using your order number and email address." },
  { t: "Are PURETÉ products suitable for my skin?", d: "Every skin is unique. Please review the ingredient list for each product when published, patch test before first use, and consult a dermatologist with any concerns. See our Product Disclaimer for details." },
];

function Faq() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Frequently Asked Questions</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Everything you may wish to know.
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
