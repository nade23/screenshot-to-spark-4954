import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/faq")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/faq") }],
    meta: [
      { property: "og:url", content: pageURL("/faq") },
      { title: "FAQ — PURETÉ" },
      { name: "description", content: "Answers about PURETÉ product availability, secure checkout, shipping and returns." },
      { property: "og:title", content: "FAQ — PURETÉ" },
      { property: "og:description", content: "Answers about PURETÉ product availability, secure checkout, shipping and returns." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faq,
});

const sections = [
  { t: "When will products be available?", d: "Products with an enabled Add to cart button can be saved in your bag and completed at secure checkout. Items that are unavailable or awaiting confirmation cannot be added." },
  { t: "Are all sales final?", d: "All sales are final, subject to replacement exceptions and applicable legal rights. Please inspect your order upon arrival and report issues within 24–48 hours. See our Returns & Refunds Policy." },
  { t: "Where do you ship?", d: "Available destinations, methods and charges are shown at checkout. See our Shipping Policy for U.S. and international delivery terms." },
  { t: "How long does delivery take?", d: "Processing takes 1–3 business days after payment confirmation. Standard U.S. shipping via USPS Ground Advantage costs $9.95 and takes an estimated 5–10 business days after dispatch. International delivery estimates after dispatch are 10–25 business days for economy and 3–8 business days for express. Pre-orders typically ship within 3–8 business days of purchase. See our Shipping Policy for details." },
  { t: "How do I track my order?", d: "Check the tracking information provided when your order ships. If you need help locating it, email support@pureteskin.com with your order number. Never share payment-card details." },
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
