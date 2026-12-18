import { pageURL } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/shipping")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/shipping") }],
    meta: [
      { property: "og:url", content: pageURL("/shipping") },
      { title: "Shipping Policy — PURETÉ" },
      { name: "description", content: "Review PURETÉ processing times, U.S. and international delivery estimates, customs fees, tracking and how to report a missing or damaged order." },
      { property: "og:title", content: "Shipping Policy — PURETÉ" },
      { property: "og:description", content: "Review PURETÉ processing times, U.S. and international delivery estimates, customs fees, tracking and how to report a missing or damaged order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shipping,
});

const email = <a className="break-all underline underline-offset-4" href="mailto:support@pureteskin.com">support@pureteskin.com</a>;

const sections = [
  { t: "Order Processing & Shipping Timeframes", d: <>
    <p>We process orders within <strong>1–3 business days</strong> after payment confirmation, excluding weekends and holidays.</p>
    <p>Delivery estimates begin when your package ships. They do not include processing time.</p>
    <table className="w-full text-left text-sm leading-relaxed">
      <caption className="sr-only">Shipping delivery estimates and pre-order processing time</caption>
      <thead><tr className="border-y border-border"><th scope="col" className="py-3 pr-3">Shipping method</th><th scope="col" className="py-3">Estimated delivery</th></tr></thead>
      <tbody>{[["U.S. standard · USPS Ground Advantage ($9.95)", "5–10"], ["International Economy", "10–25"], ["International Express", "3–8"]].map(([method, days]) => (
        <tr key={method} className="border-b border-border"><th scope="row" className="py-3 pr-3 font-normal">{method}</th><td className="py-3">{days} business days</td></tr>
      ))}
        <tr className="border-b border-border"><th scope="row" className="py-3 pr-3 font-normal">Pre-order processing</th><td className="py-3">3–8 business days before shipment</td></tr>
      </tbody>
    </table>
    <p>These timeframes are estimates from our delivery partners. Weather, customs clearance, holidays and carrier delays may affect delivery times.</p>
  </> },
  { t: "Order Tracking", d: <>
    <p>Once your order ships, we’ll email you a shipping confirmation with your tracking information.</p>
    <p>Double-check your email address at checkout. An incorrect address may prevent you from receiving shipping notifications. We encourage you to track your package until it arrives.</p>
  </> },
  { t: "Pre-Orders", d: <p>Pre-ordered products typically ship within <strong>3–8 business days</strong> of purchase. Once your package ships, the delivery estimate for your selected shipping method applies.</p> },
  { t: "International Duties, Taxes & Customs", d: <>
    <p>Your destination country may charge import duties, customs fees, taxes or other charges. You are responsible for these costs, which are separate from shipping fees paid at checkout.</p>
    <p>PURETÉ cannot control customs regulations or the amount or timing of these charges. We recommend contacting your local customs office before placing an international order.</p>
    <p>As an international customer, you are responsible for the following.</p>
    <ul>
      <li>Confirm that your destination country permits the products you purchase.</li>
      <li>Pay applicable duties, taxes and customs fees.</li>
      <li>Track and claim your package promptly.</li>
      <li>Provide any documentation required for customs clearance.</li>
    </ul>
    <p>If an international package is returned to PURETÉ because it was refused, unclaimed or subject to unpaid customs charges, the following deductions apply where permitted by law.</p>
    <ul><li>A <strong>30% restocking fee</strong></li><li>Return shipping expenses</li><li>Original shipping fees, which are nonrefundable</li></ul>
    <p>Once we receive, inspect and process the returned package, we’ll refund any remaining balance to your original payment method.</p>
  </> },
  { t: "Lost or Delayed International Shipments", d: <>
    <p>Customs inspections and import clearance may delay international shipments. We cannot consider an international package lost or begin processing a lost-package claim until <strong>35 business days from the shipment date</strong> have passed.</p>
    <p>If your package has not arrived, contact Customer Care within <strong>60 calendar days of your original purchase date</strong>. Please report significant delays early so we can document your concern.</p>
  </> },
  { t: "Incorrect or Incomplete Shipping Addresses", d: <>
    <p>You are responsible for providing accurate, complete shipping details. Before placing your order, please check the following information.</p>
    <ul><li>Full name</li><li>Street address and number</li><li>Apartment, suite or building number</li><li>City, state and ZIP or postal code</li><li>Country</li><li>Email address and telephone number</li></ul>
    <p>If you spot an error, email {email} immediately. We’ll make every reasonable effort to correct your address before shipment, but we cannot guarantee changes once processing begins.</p>
    <p>We cannot change your shipping address after dispatch. Subject to applicable law, PURETÉ is not responsible for additional costs, delays or delivery complications caused by incorrect or incomplete information provided at checkout.</p>
  </> },
  { t: "Returned-to-Sender Packages", d: <>
    <p>Carriers may return your package for any of the following reasons.</p>
    <ul><li>An incorrect or nonexistent address</li><li>Missing apartment, suite or building information</li><li>Unsuccessful delivery attempts</li><li>An unsafe or inaccessible delivery location</li><li>A recipient who has moved</li><li>A refused or unclaimed package</li></ul>
    <p>Once we receive and process a returned package, eligible customers will receive <strong>store credit for the merchandise value, excluding original shipping charges</strong>.</p>
    <p>International orders returned due to refusal, noncollection or unpaid customs charges are subject to the deductions and refund terms in Section 4.</p>
    <p>We do not automatically replace or reship returned packages. You may use your store credit to place a new order with the correct address. We cannot guarantee product availability when you reorder.</p>
  </> },
  { t: "Missing Packages & Delivery Claims", d: <>
    <p>If tracking shows your package was delivered but you haven’t received it, please take these steps immediately.</p>
    <ol className="list-decimal space-y-2 pl-5"><li>Confirm the shipping address on your order.</li><li>Check your mailbox, porch, delivery area and designated collection locations.</li><li>Ask household members, neighbors or building management.</li><li>Contact the carrier to start a delivery investigation.</li><li>Send PURETÉ Customer Care your order number and carrier claim reference.</li></ol>
    <p>Carriers may have delivery scans, photos or GPS information to help locate your package. We must allow the carrier to complete its investigation before determining the appropriate resolution.</p>
    <ul><li>We cannot replace or reship an order while an investigation is pending.</li><li>Submitting a claim does not guarantee a package will be declared lost.</li><li>The carrier determines how long the investigation takes.</li><li>If the carrier confirms loss or misdelivery, we’ll review its findings and provide an appropriate resolution.</li><li>Packages confirmed as correctly delivered are generally ineligible for refunds, store credits or replacements, except where otherwise required by law.</li></ul>
    <p>We understand how frustrating a missing delivery can be and appreciate your patience throughout the investigation.</p>
  </> },
  { t: "Signature Required Upon Delivery", d: <>
    <p>Select domestic orders may require a signature upon delivery to help reduce the risk of theft, loss and misdelivery.</p>
    <p>Please use an address where you or an authorized recipient will be available to sign for the package.</p>
  </> },
  { t: "Damaged, Incorrect or Missing Items", d: <>
    <p>Please inspect your order when it arrives. If a product is damaged, defective, incorrect or missing, contact us <strong>within 48 hours of delivery</strong>.</p>
    <p>Please include the following in your email.</p>
    <ul><li>Full name</li><li>Order number</li><li>Description of the issue</li><li>Clear photos of the affected products</li><li>Photos of the shipping box, packaging and shipping label</li></ul>
    <p>Keep all products and original packaging until we resolve your concern. Claims submitted after 48 hours may be ineligible for consideration, subject to applicable consumer protection laws.</p>
    <p>Submit order concerns by email to {email}. <strong>We cannot accept social media messages on Instagram, Facebook, TikTok or X as official order claims.</strong></p>
  </> },
  { t: "Contact Us", d: <>
    <p>For help with shipping, tracking or delivery, reach out to PURETÉ Customer Care. Please include your order number so we can assist you promptly.</p>
    <p>{email}<br /><Link to="/contact" className="underline underline-offset-4">Contact information</Link></p>
  </> },
];

function Shipping() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Shipping Policy</h1>
      <p className="mx-auto mt-6 max-w-lg text-center font-serif text-xl italic text-muted-foreground">At PURETÉ, we are committed to delivering your skincare essentials with care. Please review our shipping policy before placing your order.</p>
      <p className="mt-8 border-y border-border py-5 text-center text-sm leading-relaxed text-muted-foreground">Review these shipping terms before completing your purchase. Available shipping options and charges are shown at checkout.</p>
      <ol className="mt-12 border-t border-border">
        {sections.map((s, i) => (
          <li key={s.t} className="grid gap-3 border-b border-border py-8 md:grid-cols-[4rem_1fr]">
            <span className="font-serif italic text-gold">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0">
              <h2 className="text-2xl">{s.t}</h2>
              <div className="mt-3 space-y-4 text-[0.95rem] leading-relaxed text-foreground/85 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">{s.d}</div>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm leading-relaxed">By completing a purchase with PURETÉ, you acknowledge that you have read, understood and agreed to our Shipping Policy. Nothing in this policy limits your rights under applicable consumer protection laws.</p>
      <p className="mt-10 text-center font-serif text-xl">PURETÉ<br /><em>Even-Toned, Glowing Skin.</em></p>
    </section>
  );
}
