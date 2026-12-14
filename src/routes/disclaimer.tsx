import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/disclaimer")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/disclaimer") }],
    meta: [
      { property: "og:url", content: pageURL("/disclaimer") },
      { title: "Product Disclaimer — PURETÉ" },
      { name: "description", content: "PURETÉ general skincare information and confirmed product-specific directions, warnings and care guidance." },
      { property: "og:title", content: "Product Disclaimer — PURETÉ" },
      { property: "og:description", content: "PURETÉ general skincare information and confirmed product-specific directions, warnings and care guidance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Disclaimer,
});

const sections = [
  { t: "Cosmetic products", d: "PURETÉ skincare descriptions address cosmetic appearance and are not medical advice. No medical treatment claims are made. Dietary supplements are identified separately and include their own disclaimer." },
  { t: "Patch test", d: "Where directed on a product page or label, perform a patch test before full use. Do not use a product without its confirmed directions; stop use if irritation occurs and seek professional advice." },
  { t: "Individual results", d: "Every skin is unique. Individual results may vary, and no specific outcome is guaranteed." },
  { t: "Ingredients & sensitivities", d: "Please review the full ingredient list for each product before use, particularly if you have known allergies or sensitivities. Consult a dermatologist or physician with any concerns, including use during pregnancy or alongside prescription skincare." },
  { t: "External use only", d: "Follow each product’s confirmed external-use, eye-contact, child-safety and other warnings on its product page and label. Dietary supplements have separate directions and warnings; never apply them to the skin." },
  { t: "Storage", d: "Follow the formula-specific storage requirements and shelf-life information on each product page and label. Where no shelf life is stated, none has been confirmed." },
];

function Disclaimer() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Product Disclaimer</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Using your skincare with care.
      </p>
      <p className="mt-8 border-y border-border py-4 text-sm leading-relaxed text-foreground">Review the directions, ingredients and warnings on each product page and its physical label before use. Product details are shown only where confirmed.</p>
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
