import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/contact") }],
    meta: [
      { property: "og:url", content: pageURL("/contact") },
      { title: "Contact — PURETÉ" },
      { name: "description", content: "PURETÉ product enquiry options and support details awaiting owner confirmation." },
      { property: "og:title", content: "Contact — PURETÉ" },
      { property: "og:description", content: "PURETÉ product enquiry options and support details awaiting owner confirmation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const sections = [
  { t: "Email", d: "OWNER TO CONFIRM — support email address to be added. In the meantime, product questions can be asked through the PURETÉ Concierge on any product page." },
  { t: "Order issues", d: "Purchasing is not currently available. For future sales, the owner’s policy asks that damaged, defective, incorrect, or shipping issues be reported within 48 hours of delivery. OWNER TO CONFIRM — a working support contact must be supplied before sales open." },
  { t: "Response time", d: "OWNER TO CONFIRM — typical response time to be added." },
];

function Contact() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Contact</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Product enquiries, before launch.
      </p>
      <p className="mt-8 border-y border-border py-4 text-sm leading-relaxed text-foreground">Prelaunch contact page — support email and response times need owner confirmation. No newsletter signup or order-support form is available.</p>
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
