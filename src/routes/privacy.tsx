import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/privacy") }],
    meta: [
      { property: "og:url", content: pageURL("/privacy") },
      { title: "Privacy Policy — PURETÉ" },
      { name: "description", content: "PURETÉ draft privacy information for browsing and product enquiries before launch." },
      { property: "og:title", content: "Privacy Policy — PURETÉ" },
      { property: "og:description", content: "PURETÉ draft privacy information for browsing and product enquiries before launch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

export const privacySections = [
  { t: "Information you provide", d: "You may provide your email address, questions and other information when contacting PURETÉ. The product Concierge processes product questions using AI. If you choose to send an unanswered question to the owner, the question, product reference and email address are stored for private review. Please do not include payment details, sensitive health information or other unnecessary personal information. Purchasing is disabled, so checkout does not collect order, payment or shipping details." },
  { t: "Purposes", d: "Enquiry information is used to process product questions and allow owner review of questions you submit. Information supplied by email may be used to respond to that enquiry. This draft does not establish a marketing subscription or consent to marketing. Additional purposes, if introduced, will be described before launch." },
  { t: "Browser information, cookies & analytics", d: "Web services may process technical information such as IP address, browser type and request data to deliver the site. Browser storage may support site operation and owner sign-in. Google Analytics is used to record how visitors use the site, including pages viewed, product pages opened, searches made and questions sent to the owner. No advertising tracking or ad-remarketing services are installed. You can prevent this recording through your browser settings. The complete storage and cookie inventory remains under review." },
  { t: "Service providers", d: "The website and Concierge rely on services for hosting, AI question processing, account access and question storage. Information needed for those features may be processed by those services. Provider identities, contractual safeguards, processing locations and any other sharing practices require confirmation before launch. No payment or shipping service is being offered through checkout." },
  { t: "Retention", d: "Retention periods for enquiries, submitted questions and account-related information have not been finalized. Policy details to be confirmed before launch. Please contact us about a specific record rather than relying on a promised deletion schedule." },
  { t: "Security", d: "No internet transmission or storage system can be guaranteed completely secure. Avoid sending sensitive information through product questions or email. This draft does not promise a particular security certification or absolute protection; the final policy will describe confirmed safeguards." },
  { t: "Your choices & privacy requests", d: "You can browse without submitting a question, choose not to send an unanswered question, and manage browser storage through your browser settings; doing so may affect site features. Contact us to request access, correction or deletion of information you provided, or to ask about other privacy choices. Any legal rights and applicable exceptions depend on the law that applies to you; the final policy will explain the confirmed request process without limiting applicable rights." },
  { t: "Children’s privacy", d: "Please do not submit personal information about children through the Concierge or email. If you believe a child’s information has been submitted, contact us so the concern can be reviewed. The intended age audience, applicable age thresholds and handling procedures require confirmation before launch." },
  { t: "Policy updates", d: "This is a pre-launch draft, not a statement that all future practices have been finalized. It may change as the website and services develop. The approved policy and its effective date will be posted here before launch, with notice of material changes where required by applicable law." },
];

function Privacy() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Privacy Policy</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Your information, treated with care.
      </p>
      <p className="mt-8 border-y border-border py-4 text-sm leading-relaxed text-foreground">Pre-launch draft. Purchasing is disabled. Policy details to be confirmed before launch.</p>
      <ol className="mt-16 border-t border-border">
        {privacySections.map((s, i) => (
          <li key={s.t} className="grid gap-3 border-b border-border py-8 md:grid-cols-[4rem_1fr]">
            <span className="font-serif italic text-gold">0{i + 1}</span>
            <div>
              <h2 className="text-2xl">{s.t}</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-foreground/75">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="mt-10 text-2xl">Contact for privacy questions</h2>
      <p className="mt-3 text-[0.95rem] leading-relaxed">Email <a href="mailto:support@pureteskin.com" className="inline-flex min-h-11 items-center break-all underline underline-offset-4">support@pureteskin.com</a> with privacy questions or requests.</p>
    </section>
  );
}
