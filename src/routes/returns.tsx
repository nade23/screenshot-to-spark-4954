import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/returns")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/returns") }],
    meta: [
      { property: "og:url", content: pageURL("/returns") },
      { title: "Returns & Refunds — PURETÉ" },
      { name: "description", content: "Read PURETÉ’s final-sale policy, replacement process for incorrect or damaged items, and 24–48-hour order issue reporting guidance." },
      { property: "og:title", content: "Returns & Refunds — PURETÉ" },
      { property: "og:description", content: "Read PURETÉ’s final-sale policy, replacement process for incorrect or damaged items, and 24–48-hour order issue reporting guidance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Returns,
});

const sections = [
  { t: "All sales are final", d: "Because skincare products are personal-use items, we do not accept returns for hygiene and sanitary reasons. We do not offer refunds or exchanges for a change of mind. The replacement exceptions below apply to incorrect, damaged or defective items, subject to your rights under applicable law." },
  { t: "Incorrect items or order details", d: "If your order does not match the items you purchased, email support@pureteskin.com with your order number and a clear photograph of the incorrect item. Once we confirm the error, we will send the correct item within 2–3 business days. This is a dispatch timeframe, not a delivery guarantee." },
  { t: "Damaged or defective items", d: "If an item arrives damaged or defective, email us with your order number, a description of the issue and clear photographs. We will provide return instructions. The affected item must be returned to PURETÉ for replacement with the same item; please contact us before sending it back." },
  { t: "Report an order issue within 24–48 hours", d: "Please inspect your order when it arrives and email us promptly, within 24–48 hours of receipt, so we can review any incorrect, damaged or defective items. Our standard reporting deadline is 48 hours after receipt. This deadline does not limit any rights or remedies required by applicable law." },
  { t: "Skin sensitivity & safe use", d: "Before first use of a topical skincare product, patch test according to its approved directions and review the ingredient list on its label. Do not use an item if you cannot confirm its ingredients or directions. Individual sensitivities and allergic reactions can occur; a patch test does not guarantee that a reaction will not develop. Stop use if irritation occurs and seek medical advice as needed. Consult a qualified healthcare professional if you have concerns." },
  { t: "Scent preferences", d: "Some skincare ingredients may have a natural or distinctive scent. Personal scent preferences alone are not grounds for a return, refund or exchange. If a scent seems unexpectedly different or you suspect a product is defective, stop use and email us so we can review it. Do not add essential oils, fragrance oils or other ingredients to a finished skincare product, as this may affect its safety and stability." },
  { t: "Agreement & your legal rights", d: "By completing a purchase from PURETÉ, you acknowledge this Returns & Refunds Policy, including its scent-preference terms. Nothing in this policy excludes or limits consumer rights, refunds or other remedies that cannot lawfully be excluded or limited. Those rights take precedence over our final-sale and reporting terms." },
];

function Returns() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Returns &amp; Refunds</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Thoughtful care. Clear purchase terms.
      </p>
      <p className="mt-8 border-y border-border py-4 text-sm leading-relaxed text-foreground">All sales are final, subject to the replacement exceptions and legal rights described below. Purchases are not currently enabled on this website.</p>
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
      <h2 className="mt-10 text-2xl">Contact us</h2>
      <a href="mailto:support@pureteskin.com" className="mt-3 inline-flex min-h-11 items-center break-all text-[0.95rem] underline underline-offset-4">support@pureteskin.com</a>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-foreground/75">Please send order concerns by email. Messages on Instagram, Facebook or X (Twitter) do not count as an email report.</p>
    </section>
  );
}
