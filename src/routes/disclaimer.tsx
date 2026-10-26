import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Product Disclaimer — PURETÉ" },
      { name: "description", content: "Important information about using PURETÉ skincare products safely." },
      { property: "og:title", content: "Product Disclaimer — PURETÉ" },
      { property: "og:description", content: "Important information about using PURETÉ skincare products safely." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Disclaimer,
});

const sections = [
  { t: "Cosmetic products", d: "PURETÉ products are cosmetics. They are not intended to diagnose, treat, cure, or prevent any disease or medical condition." },
  { t: "Patch test", d: "Always perform a patch test before first use. Apply a small amount to a discreet area of skin and wait 24 hours. Discontinue use if irritation occurs." },
  { t: "Individual results", d: "Every skin is unique. Individual results may vary, and no specific outcome is guaranteed." },
  { t: "Ingredients & sensitivities", d: "Please review the full ingredient list for each product before use, particularly if you have known allergies or sensitivities. Consult a dermatologist or physician with any concerns, including use during pregnancy or alongside prescription skincare." },
  { t: "External use only", d: "PURETÉ products are for external use only. Avoid contact with eyes; if contact occurs, rinse thoroughly with water. Keep out of reach of children." },
  { t: "Storage", d: "OWNER TO CONFIRM — storage guidance (for example, store in a cool, dry place away from direct sunlight) and shelf life after opening to be added per product." },
];

function Disclaimer() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Product Disclaimer</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Using your skincare with care.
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
