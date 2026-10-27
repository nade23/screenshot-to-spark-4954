import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/privacy") }],
    meta: [
      { property: "og:url", content: pageURL("/privacy") },
      { title: "Privacy Policy — PURETÉ" },
      { name: "description", content: "PURETÉ prelaunch privacy information and practices awaiting owner confirmation." },
      { property: "og:title", content: "Privacy Policy — PURETÉ" },
      { property: "og:description", content: "PURETÉ prelaunch privacy information and practices awaiting owner confirmation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

const sections = [
  { t: "Information we collect", d: "The product Concierge accepts questions and, if you choose to send an unanswered question, stores that question, the product reference, and your email for the owner. The private owner inbox uses account sign-in. Checkout does not collect payment, shipping, or order details because purchasing is not available. OWNER TO CONFIRM — the complete data inventory, analytics, cookies, and browser storage." },
  { t: "How we use it", d: "Questions are processed by the AI product Concierge; submitted unanswered questions and email addresses appear in the private owner inbox for review. Order fulfilment and order-update emails are not implemented. OWNER TO CONFIRM — all approved purposes and any marketing practices." },
  { t: "Sharing", d: "OWNER TO CONFIRM — providers involved in website hosting, account access, question storage, and AI question processing; their data handling and any sharing or sale practices. Payment and shipping integrations are not implemented." },
  { t: "Your choices", d: "OWNER TO CONFIRM — how to request access to, correction of, or deletion of your personal information, and the contact for privacy requests." },
  { t: "Data retention & security", d: "OWNER TO CONFIRM — how long information is kept and the safeguards in place." },
  { t: "Changes to this policy", d: "This policy may be updated as PURETÉ's practices are confirmed. The latest version will always appear on this page." },
];

function Privacy() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Privacy Policy</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Your information, treated with care.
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
