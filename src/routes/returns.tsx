import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/returns")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/returns") }],
    meta: [
      { property: "og:url", content: pageURL("/returns") },
      { title: "Return & Refund Policy — PURETÉ" },
      { name: "description", content: "PURETÉ final-sale policy for future purchases; checkout and sales are not yet available." },
      { property: "og:title", content: "Return & Refund Policy — PURETÉ" },
      { property: "og:description", content: "PURETÉ future final-sale policy, including a 48-hour issue window and applicable legal rights." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Returns,
});

const sections = [
  { t: "All sales are final", d: "Due to the personal-care nature of skincare and for hygiene reasons, when sales open, all PURETÉ purchases will be final sale, subject to applicable legal rights." },
  { t: "No returns or exchanges", d: "When purchasing becomes available, skincare orders will not be eligible for returns or exchanges except where applicable law requires otherwise." },
  { t: "Review before checkout", d: "Purchasing and checkout are not implemented. Before sales open, checkout must include an unchecked, required final-sale acknowledgment recorded with each order." },
  { t: "Reporting an issue", d: "If your order arrives damaged, defective, incorrect, or has a shipping issue, the owner’s policy requires reporting within 48 hours of delivery. Include your order number and photographs when available. OWNER TO CONFIRM — a working support contact before sales open. This policy does not prevent you from reporting issues or exercising applicable legal rights." },
  { t: "Our review", d: "PURETÉ will review every reported issue with care and determine an appropriate resolution." },
  { t: "Your legal rights", d: "This policy does not waive any rights or remedies you may have under applicable law." },
];

function Returns() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Return &amp; Refund Policy</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Final-sale terms for future purchases.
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
