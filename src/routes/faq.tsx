import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/faq")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/faq") }],
    meta: [
      { property: "og:url", content: pageURL("/faq") },
      { title: "FAQ — PURETÉ" },
      { name: "description", content: "Answers about the PURETÉ Coming Soon collection and prelaunch status." },
      { property: "og:title", content: "FAQ — PURETÉ" },
      { property: "og:description", content: "Answers about the PURETÉ Coming Soon collection and prelaunch status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faq,
});

const sections = [
  { t: "When will products be available?", d: "All 8 PURETÉ products are Coming Soon and cannot be purchased. Approved product details and real inventory are required before sales open. A launch-notification signup is not available." },
  { t: "Are all sales final?", d: "When sales open, purchases will be final sale, subject to applicable legal rights. Our Return & Refund Policy includes the owner’s 48-hour issue-reporting window. Checkout is not currently available." },
  { t: "Where do you ship?", d: "OWNER TO CONFIRM — shipping regions and rates are being finalized. See the Shipping Policy page for the latest information." },
  { t: "How long does delivery take?", d: "OWNER TO CONFIRM — processing and delivery timeframes are being finalized." },
  { t: "How do I track my order?", d: "Order tracking is not implemented. Checkout, order processing, and order or shipping confirmation emails are also not available." },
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
