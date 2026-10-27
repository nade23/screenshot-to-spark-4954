import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/terms") }],
    meta: [
      { property: "og:url", content: pageURL("/terms") },
      { title: "Terms of Service — PURETÉ" },
      { name: "description", content: "PURETÉ prelaunch website terms and purchase terms awaiting owner confirmation." },
      { property: "og:title", content: "Terms of Service — PURETÉ" },
      { property: "og:description", content: "PURETÉ prelaunch website terms and purchase terms awaiting owner confirmation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

const sections = [
  { t: "Use of this site", d: "This website currently presents the planned PURETÉ collection and accepts product enquiries. OWNER TO CONFIRM — complete website-use terms and legal business identity before launch." },
  { t: "Products & availability", d: "Products marked “Coming soon” are not yet available for purchase. Approved product details, pricing, and real inventory are required before sales open." },
  { t: "Orders & final sale", d: "Checkout and purchasing are not implemented. When sales open, the owner’s final-sale policy will apply, subject to applicable legal rights, including a 48-hour window to report delivery issues. The required final-sale checkout acknowledgment and order recording are not implemented." },
  { t: "Intellectual property", d: "OWNER TO CONFIRM — ownership and usage rights for the brand, text, and every image or video before launch. Campaign photography is pending approval; the visual placement guide is not a licensed standalone asset." },
  { t: "Limitation of liability", d: "OWNER TO CONFIRM — to be reviewed with legal counsel before launch. Nothing in these terms excludes rights you have under applicable law." },
  { t: "Governing law", d: "OWNER TO CONFIRM — governing jurisdiction to be added." },
];

function Terms() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Terms of Service</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        The terms of our maison.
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
