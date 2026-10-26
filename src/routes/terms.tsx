import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — PURETÉ" },
      { name: "description", content: "The terms that govern use of the PURETÉ website and purchases of PURETÉ products." },
      { property: "og:title", content: "Terms of Service — PURETÉ" },
      { property: "og:description", content: "The terms that govern use of the PURETÉ website and purchases of PURETÉ products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

const sections = [
  { t: "Use of this site", d: "By using the PURETÉ website you agree to these terms. The site and its content are provided for personal, non-commercial use." },
  { t: "Products & availability", d: "Products marked “Coming soon” are not yet available for purchase. Product details, pricing, and availability are confirmed at the time of launch." },
  { t: "Orders & final sale", d: "All PURETÉ purchases are final sale. Please review your order carefully before checkout, and see our Return & Refund Policy for how to report an issue within 48 hours of delivery." },
  { t: "Intellectual property", d: "All content on this site — including the PURETÉ name, imagery, and text — belongs to PURETÉ and may not be reproduced without permission." },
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
