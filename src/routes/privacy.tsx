import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/privacy") }],
    meta: [
      { property: "og:url", content: pageURL("/privacy") },
      { title: "Privacy Policy — PURETÉ" },
      { name: "description", content: "How PURETÉ handles information when you browse, use the Concierge or place an order." },
      { property: "og:title", content: "Privacy Policy — PURETÉ" },
      { property: "og:description", content: "How PURETÉ handles information when you browse, use the Concierge or place an order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

export const privacySections = [
  {
    "t": "Shopping and checkout",
    "d": "When you shop, we use information about the products in your bag to show your selections and help you check out. Our secure checkout provider handles checkout. Depending on the order, that provider and its payment partners process contact information, billing and shipping addresses, payment details and order information. We use order details to process purchases, arrange delivery, assist with problems, prevent fraud and maintain business records."
  },
  {
    "t": "Questions and the PURETÉ Concierge",
    "d": "When you email us, we use your message and contact details to respond. Our product Concierge uses AI to process questions. If you choose to send an unanswered question to us for review, we store your question, the product reference and your email address. Please leave out payment card details, private health information and personal information about children."
  },
  {
    "t": "Cookies, browser storage and analytics",
    "d": "Your browser can store a cart reference so we can retrieve your bag. Our site and hosting providers may process IP addresses, device and browser information and page requests. We use Google Analytics to understand visits, including product views, searches and whether a question was sent for review. There is no advertising tracking or ad-remarketing on this site. Our checkout provider and its partners may use cookies to operate checkout and help detect fraud.\n\nYou can manage cookies and site data in your browser. Blocking or deleting them may affect your bag and checkout. You can also use the Google Analytics opt-out add-on in supported browsers."
  },
  {
    "t": "Who receives information",
    "d": "Services that help us host the store, process payments, deliver orders, answer questions and measure site use may receive information needed for those tasks. These include our checkout and payment providers, delivery carriers, Google Analytics and our hosting, email, database and AI providers. We may disclose records to meet legal obligations or address fraud and security issues."
  },
  {
    "t": "Retention and security",
    "d": "How long we need information depends on the purpose, including fulfilling orders, resolving disputes, answering questions and meeting recordkeeping obligations. No online service can guarantee complete security."
  },
  {
    "t": "Your choices",
    "d": "To ask about your information, request access, correction or deletion, or report a child’s information submitted in error, email support@pureteskin.com. We may need to verify your identity. Available rights and exceptions depend on where you live. We’ll post changes to this policy here."
  }
];

function Privacy() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="eyebrow text-center text-gold">Client care</p>
      <h1 className="mt-5 text-center text-5xl md:text-6xl">Privacy Policy</h1>
      <p className="mx-auto my-8 max-w-xl text-center text-lg leading-relaxed">This policy explains how PURETÉ handles information when you browse our store, ask a question or place an order.</p>
      {privacySections.map(({ t, d }) => (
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
