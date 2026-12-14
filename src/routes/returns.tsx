import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/returns")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/returns") }],
    meta: [
      { property: "og:url", content: pageURL("/returns") },
      { title: "Returns & Refunds — PURETÉ" },
      { name: "description", content: "Read PURETÉ’s final-sale policy, replacement process for incorrect or damaged items, and 48-hour order issue reporting guidance." },
      { property: "og:title", content: "Returns & Refunds — PURETÉ" },
      { property: "og:description", content: "Read PURETÉ’s final-sale policy, replacement process for incorrect or damaged items, and 48-hour order issue reporting guidance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Returns,
});

const returnsSections = [
  {
    "t": "Something wrong with your order?",
    "d": "Please inspect your delivery and email support@pureteskin.com within 48 hours of delivery. Include your name, order number, a description of the problem and photos of the items received, outer box, packaging and shipping label. Keep everything until we resolve your concern.\n\nPlease use email for order claims. Social media messages do not count as a report. The 48-hour window does not limit rights or remedies required by applicable law."
  },
  {
    "t": "Incorrect or missing items",
    "d": "If we sent the wrong item, we’ll dispatch the correct one within 2–3 business days after confirming our error. Delivery time is additional. For a missing item, tell us which product was absent so we can check the packing and shipping records and follow up with you."
  },
  {
    "t": "Damaged or defective products",
    "d": "Contact us before sending anything back. We’ll provide return instructions. For a same-item replacement, return the affected product as directed. If a product smells unexpectedly different or seems defective, stop using it and contact us."
  },
  {
    "t": "Skin sensitivity",
    "d": "Review the label and follow its directions, including any patch-test instructions. If you experience irritation, stop using the product. If you have a concern about a reaction, contact a healthcare professional."
  },
  {
    "t": "Missing deliveries and returned parcels",
    "d": "If your entire package is missing, contact the carrier promptly, then send us your order number and claim reference. See our Shipping Policy for investigation timelines and next steps.\n\nEligible returned-to-sender orders receive store credit for the merchandise value, excluding original shipping. We do not automatically reship returned orders. If you reorder, check your address and current availability.\n\nFor international packages returned because they were refused, unclaimed or subject to unpaid customs charges, a different rule applies. Where permitted by law, we deduct a 30% restocking fee and return shipping expenses. Original shipping fees are nonrefundable. After receiving, inspecting and processing the return, we refund any remaining balance to the original payment method."
  },
  {
    "t": "Your rights",
    "d": "By purchasing, you acknowledge this policy. Nothing here limits your rights under applicable consumer protection laws."
  }
];

function Returns() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="eyebrow text-center text-gold">Client care</p>
      <h1 className="mt-5 text-center text-5xl md:text-6xl">Returns &amp; Refunds</h1>
      <p className="mx-auto my-8 max-w-xl text-center text-lg leading-relaxed">All sales are final, subject to the exceptions below and your rights under applicable law. For hygiene reasons, we don’t accept personal-care returns, refunds or exchanges for a change of mind or scent preference.</p>
      {returnsSections.map(({ t, d }) => (
        <section key={t} className="border-t border-border py-7">
          <h2 className="text-2xl">{t}</h2>
          {d.split("\n\n").map((part) => (
            <p key={part} className="mt-3 leading-relaxed text-foreground/80">
              {part.split(/(support@pureteskin\.com|Shipping Policy|Returns & Refunds Policy|Privacy Policy)/).map((word, i) => {
                const href = links[word];
                return href ? <a key={i} className="break-words underline underline-offset-4" href={href}>{word}</a> : word;
              })}
            </p>
          ))}
        </section>
      ))}
    </section>
  );
}

const links: Record<string, string> = {
  "support@pureteskin.com": "mailto:support@pureteskin.com",
  "Shipping Policy": "/shipping",
  "Returns & Refunds Policy": "/returns",
  "Privacy Policy": "/privacy",
};
