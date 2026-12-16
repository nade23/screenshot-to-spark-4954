import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/terms") }],
    meta: [
      { property: "og:url", content: pageURL("/terms") },
      { title: "Terms of Service — PURETÉ" },
      { name: "description", content: "Terms for browsing PURETÉ and purchasing available products through secure checkout." },
      { property: "og:title", content: "Terms of Service — PURETÉ" },
      { property: "og:description", content: "Terms for browsing PURETÉ and purchasing available products through secure checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

export const termsSections = [
  {
    "t": "Using the store",
    "d": "Use the site lawfully and provide accurate information you have permission to share. Please do not interfere with the store, attempt unauthorized access or misuse our contact and Concierge features."
  },
  {
    "t": "Orders and payment",
    "d": "Adding a product to your bag does not reserve stock or place an order. Review the items, quantities, delivery address, price, shipping charges and taxes shown at secure checkout before submitting payment. You authorize the payment provider to charge your selected payment method for the total you approve. International orders may incur separate customs charges."
  },
  {
    "t": "Shipping and returns",
    "d": "Please read our Shipping Policy and Returns & Refunds Policy before ordering. Delivery estimates start at dispatch. If we cannot ship within the promised time, we’ll contact you about the delay and offer the applicable options to wait or cancel for a refund.\n\nAll sales are final, subject to the exceptions in our policies and your rights under applicable law. Please report incorrect, missing, damaged or defective items within 48 hours of delivery."
  },
  {
    "t": "Product information",
    "d": "Check the product label for ingredients, instructions and warnings. If information is missing or inconsistent, ask us before use. Results vary. Website content and AI-generated Concierge responses are general information and cannot replace professional medical advice. The Concierge can make mistakes."
  },
  {
    "t": "Content and third-party services",
    "d": "Contact us before using PURETÉ branding, photographs or text commercially. Third-party materials belong to their respective owners. Our checkout provider, payment providers and external websites may have their own terms and privacy policies. See our Privacy Policy for details about data use."
  },
  {
    "t": "Updates and questions",
    "d": "We may update these terms on this page. Nothing in these terms limits rights that cannot lawfully be excluded. For questions about an order or these terms, contact support@pureteskin.com."
  }
];

function Terms() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="eyebrow text-center text-gold">Client care</p>
      <h1 className="mt-5 text-center text-5xl md:text-6xl">Terms of Service</h1>
      <p className="mx-auto my-8 max-w-xl text-center text-lg leading-relaxed">These terms apply when you visit PURETÉ, use the product Concierge or place an order through our store.</p>
      {termsSections.map(({ t, d }) => (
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
