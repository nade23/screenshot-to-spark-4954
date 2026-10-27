import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/terms") }],
    meta: [
      { property: "og:url", content: pageURL("/terms") },
      { title: "Terms of Service — PURETÉ" },
      { name: "description", content: "Draft terms for using the PURETÉ website. All products are Coming Soon and purchasing is disabled." },
      { property: "og:title", content: "Terms of Service — PURETÉ" },
      { property: "og:description", content: "Draft terms for using the PURETÉ website. All products are Coming Soon and purchasing is disabled." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

const sections = [
  { t: "Using the website", d: "This site presents the planned PURETÉ collection and accepts product enquiries. Please use it lawfully, provide only information you are entitled to share, and do not interfere with site operation, attempt unauthorized access or misuse enquiry features." },
  { t: "Coming Soon & availability", d: "All eight products are Coming Soon. Purchasing and checkout are disabled; browsing a product page does not place an order, reserve stock or create a purchase agreement. Product names identify the planned collection, not a promise of launch date or availability." },
  { t: "Product information", d: "Approved product descriptions, ingredients, directions, sizes and prices will be shared when confirmed. Do not rely on incomplete product pages as instructions or efficacy guarantees. Product information may be corrected or updated before launch; no fictional packshot represents an approved product." },
  { t: "Future purchase terms", d: "Shipping, cancellation, return and refund terms will be published before orders open. This pre-launch draft does not establish final sales terms or enable a transaction. Policy details to be confirmed before launch." },
  { t: "Intellectual property", d: "The PURETÉ name and website materials may be protected by intellectual property law. Viewing the site does not grant permission to reproduce its branding, text or images for commercial use. Contact us about permissions. Ownership and licence details will be confirmed before launch; this draft does not claim exclusive ownership of every third-party asset." },
  { t: "Third-party services & links", d: "Some features, including the AI product Concierge, rely on third-party services. External websites or services may have their own terms and privacy policies. A link is not a guarantee of third-party content or availability. Review relevant terms before sharing information with a third party." },
  { t: "Website & skincare disclaimers", d: "The website and Concierge provide general information, not medical advice. AI responses may be incomplete or inaccurate; request clarification rather than treating them as product instructions. Site access may be interrupted, and information may change. This draft makes no product-performance guarantee and does not replace advice from a qualified professional." },
  { t: "Liability & applicable rights", d: "Responsibility for loss or damage depends on the circumstances and applicable law. This draft does not establish a blanket waiver, a liability cap or an exclusion of rights that cannot lawfully be excluded. Final liability language, legal business identity and any governing-law or dispute terms require review before launch." },
  { t: "Changes to these terms", d: "These draft terms may be updated as PURETÉ prepares for launch. The final terms and effective date will be posted here before purchasing opens. Nothing in this draft removes rights required by applicable law." },
];

function Terms() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Terms of Service</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        The terms of our maison.
      </p>
      <p className="mt-8 border-y border-border py-4 text-sm leading-relaxed text-foreground">Pre-launch draft. Purchasing is disabled. Policy details to be confirmed before launch.</p>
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
      <h2 className="mt-10 text-2xl">Questions about these terms</h2>
      <a href="mailto:support@pureteskin.com" className="mt-3 inline-flex min-h-11 items-center break-all text-[0.95rem] underline underline-offset-4">support@pureteskin.com</a>
    </section>
  );
}
