import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/contact") }],
    meta: [
      { property: "og:url", content: pageURL("/contact") },
      { title: "Contact Us — PURETÉ" },
      { name: "description", content: "Contact PURETÉ at support@pureteskin.com with product or policy questions while we prepare for launch." },
      { property: "og:title", content: "Contact Us — PURETÉ" },
      { property: "og:description", content: "Contact PURETÉ at support@pureteskin.com with product or policy questions while we prepare for launch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const sections = [
  { t: "Questions are welcome", d: "We welcome questions about the planned collection, the website and our draft policies. Please email us without including payment details or sensitive health information." },
  { t: "Preparing for launch", d: "PURETÉ products are not available to purchase yet. Orders, checkout and payments are not available, and product launch dates have not been announced. Approved product information and final purchase policies will be shared before sales open." },
  { t: "Product enquiries", d: "You can also ask the PURETÉ Concierge a question on a product page. The Concierge uses available product information and cannot confirm details that are still pending. Email us if you would prefer to contact the brand directly." },
];

function Contact() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Contact Us</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Product enquiries, before launch.
      </p>
      <div className="mt-8 border-y border-border py-6 text-center">
        <h2 className="text-2xl">Email PURETÉ</h2>
        <a href="mailto:support@pureteskin.com" className="mt-3 inline-flex min-h-11 items-center break-all text-primary underline underline-offset-4">support@pureteskin.com</a>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">PURETÉ is preparing for launch. We invite your questions.</p>
      </div>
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
