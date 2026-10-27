import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/returns")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/returns") }],
    meta: [
      { property: "og:url", content: pageURL("/returns") },
      { title: "Returns & Refunds — PURETÉ" },
      { name: "description", content: "PURETÉ purchasing is disabled. Final return, cancellation and refund policies will be posted before orders open." },
      { property: "og:title", content: "Returns & Refunds — PURETÉ" },
      { property: "og:description", content: "PURETÉ purchasing is disabled. Final return, cancellation and refund policies will be posted before orders open." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Returns,
});

const sections = [
  { t: "Purchases are not open", d: "All eight PURETÉ products are Coming Soon. Purchasing, checkout and payments are disabled, so orders cannot currently be placed through this website." },
  { t: "Final policy before orders open", d: "The final return, cancellation and refund policy will be published before orders open. Policy details to be confirmed before launch. This draft does not establish return eligibility, a final-sale rule, an exchange offer or a cancellation entitlement for future purchases." },
  { t: "Windows, process & refund timing", d: "No specific return window, issue-reporting deadline, refund method or refund timeline is promised here. Any applicable requirements and the process for contacting PURETÉ about an order will be described in the approved policy before sales begin." },
  { t: "Questions & applicable rights", d: "Please contact us if you have questions about these draft terms. Nothing in this draft is intended to limit rights or remedies that cannot lawfully be limited. The approved policy will reflect the law applicable to the business and its customers." },
];

function Returns() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Returns &amp; Refunds</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Clear policies, before purchases begin.
      </p>
      <p className="mt-8 border-y border-border py-4 text-sm leading-relaxed text-foreground">Pre-launch draft. Purchases are not currently enabled. Policy details to be confirmed before launch.</p>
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
    </section>
  );
}
