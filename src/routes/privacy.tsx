import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — PURETÉ" },
      { name: "description", content: "How PURETÉ collects, uses, and protects your personal information." },
      { property: "og:title", content: "Privacy Policy — PURETÉ" },
      { property: "og:description", content: "How PURETÉ collects, uses, and protects your personal information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

const sections = [
  { t: "Information we collect", d: "When you contact us or place an order, we may collect your name, email address, shipping details, and order information. OWNER TO CONFIRM — full list of data collected, including any analytics or cookies in use." },
  { t: "How we use it", d: "We use your information to respond to enquiries, process and deliver orders, and provide order updates. OWNER TO CONFIRM — any additional uses, such as marketing emails." },
  { t: "Sharing", d: "OWNER TO CONFIRM — which service providers (payment, shipping, email) receive information to fulfil orders. PURETÉ does not sell your personal information." },
  { t: "Your choices", d: "OWNER TO CONFIRM — how to request access to, correction of, or deletion of your personal information, and the contact for privacy requests." },
  { t: "Data retention & security", d: "OWNER TO CONFIRM — how long information is kept and the safeguards in place." },
  { t: "Changes to this policy", d: "This policy may be updated as PURETÉ's practices are confirmed. The latest version will always appear on this page." },
];

function Privacy() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-28 pt-16 md:pt-28">
      <p className="eyebrow text-center text-gold">Client Care</p>
      <h1 className="mt-5 text-center text-[2.6rem] leading-[1.05] md:text-6xl">Privacy Policy</h1>
      <p className="mx-auto mt-6 max-w-md text-center font-serif text-xl italic text-muted-foreground">
        Your information, treated with care.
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
