import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Droplets, HeartHandshake, Stethoscope, Sun } from "lucide-react";
import { pageURL } from "@/lib/seo";
import { VitiligoWaitlist } from "@/components/VitiligoWaitlist";
import heroImage from "@/assets/vitiligo/hero.webp.asset.json";
import understandingImage from "@/assets/vitiligo/understanding.webp.asset.json";
import communityWomanImage from "@/assets/vitiligo/community-woman.webp.asset.json";
import communityManImage from "@/assets/vitiligo/community-man.webp.asset.json";
import shareImage from "@/assets/vitiligo/share.jpg.asset.json";

const title = "Vitiligo Care: Education & Community — PURETÉ";
const description = "Compassionate vitiligo education, everyday skincare guidance and community, with resources from the American Academy of Dermatology.";
const socialImage = pageURL(shareImage.url);

export const Route = createFileRoute("/vitiligo")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/vitiligo") }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageURL("/vitiligo") },
      { property: "og:image", content: socialImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: socialImage },
    ],
  }),
  component: VitiligoPage,
});

const AAD = {
  overview: "https://www.aad.org/public/diseases/a-z/vitiligo-overview",
  causes: "https://www.aad.org/public/diseases/a-z/vitiligo-causes",
  selfCare: "https://www.aad.org/public/diseases/a-z/vitiligo-self-care",
  diagnosis: "https://www.aad.org/public/diseases/a-z/vitiligo-treatment",
};

function ResourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="link-lux inline-flex items-center gap-1.5 text-primary underline decoration-gold/60 underline-offset-4">
      {children}<ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}

function PhotoCredit({ href, name, onDark = false }: { href: string; name: string; onDark?: boolean }) {
  return (
    <figcaption className={`mt-2 text-[0.68rem] leading-relaxed ${onDark ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
      Photography: <a href={href} target="_blank" rel="noreferrer" className="underline underline-offset-4">{name} / Pexels</a>
    </figcaption>
  );
}

const care = [
  {
    icon: Droplets,
    title: "Moisturize for comfort",
    text: "A gentle, fragrance-free moisturizer can help with dryness and keep skin feeling comfortable. This is everyday skin care, not a treatment for vitiligo. Introduce products one at a time and stop if irritation occurs.",
  },
  {
    icon: Sun,
    title: "Protect skin from the sun",
    text: "Areas that have lost pigment can sunburn easily. Seek shade, wear protective clothing and use a broad-spectrum, water-resistant sunscreen with SPF 30 or higher on exposed skin when outdoors.",
  },
  {
    icon: HeartHandshake,
    title: "Keep your routine gentle",
    text: "Avoid harsh scrubbing and protect skin from cuts, burns and other injuries. Choose products for comfort and tolerance, not to change your natural pigmentation.",
  },
  {
    icon: Stethoscope,
    title: "Talk with a dermatologist",
    text: "A board-certified dermatologist can confirm what is causing lighter patches, answer questions and discuss options if you want them. Seek personal advice for new, changing or uncomfortable skin changes.",
  },
];

const faqs = [
  {
    question: "What is vitiligo?",
    answer: "Vitiligo is an autoimmune condition that causes skin to lose color. Areas may look lighter than your natural skin tone, white or pink, and hair in an affected area may also lose color. It can affect people of every skin tone.",
  },
  {
    question: "Is vitiligo contagious?",
    answer: "No. You cannot catch vitiligo from another person or pass it to someone through contact.",
  },
  {
    question: "How can I protect my skin from the sun?",
    answer: "The American Academy of Dermatology recommends seeking shade, wearing sun-protective clothing and applying a broad-spectrum, water-resistant sunscreen with SPF 30 or higher to skin not covered by clothing when outdoors.",
  },
  {
    question: "When should I see a dermatologist?",
    answer: "See a board-certified dermatologist when you notice unexplained lighter or white patches, if you are uncertain about a diagnosis, or when skin changes worry you. Several conditions can cause loss of color, so an accurate diagnosis matters.",
  },
  {
    question: "How can I receive product updates?",
    answer: "Join the interest list above with your email and explicit consent. You will receive updates about Vitiligo Care and future product availability. No medical information is requested.",
  },
];

function VitiligoPage() {
  return (
    <div>
      <section className="grid bg-primary text-primary-foreground lg:min-h-[680px] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex items-center px-6 py-16 md:px-12 md:py-20 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))]">
          <div className="max-w-xl fade-up">
            <p className="eyebrow text-gold">Vitiligo Care · Education &amp; community</p>
            <h1 className="mt-6 text-[3.25rem] leading-[0.98] md:text-7xl">Every Shade<br className="hidden md:block" /> Deserves Care.</h1>
            <p className="mt-7 max-w-md font-serif text-2xl italic leading-snug text-primary-foreground/85">
              Understanding vitiligo, embracing individuality and supporting your everyday skincare journey.
            </p>
            <a href="#understanding" className="btn-lux-light mt-9 inline-flex gap-3">
              Explore Vitiligo Care <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="relative min-h-[480px] overflow-hidden bg-secondary md:min-h-[620px] lg:min-h-full">
          <img
            src={heroImage.url}
            alt="Portrait of a man with vitiligo looking directly at the camera"
            width={1600}
            height={2400}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[50%_24%]"
          />
          <a
            href="https://www.pexels.com/photo/black-man-with-vitiligo-wearing-underpants-sitting-on-floor-5301542/"
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-3 right-3 bg-primary/85 px-3 py-2 text-[0.65rem] text-primary-foreground underline underline-offset-4"
          >
            Photography: Armin Rimoldi / Pexels
          </a>
        </div>
      </section>

      <section id="understanding" aria-labelledby="understanding-heading" className="scroll-mt-24 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[1.05fr_0.75fr] lg:gap-20">
          <div>
            <p className="eyebrow text-gold">01 · Understanding Vitiligo</p>
            <h2 id="understanding-heading" className="mt-5 text-4xl leading-tight md:text-6xl">Knowledge, with compassion.</h2>
            <p className="mt-7 text-base leading-relaxed text-foreground/80">
              Vitiligo is an autoimmune condition that causes skin to lose color. The immune system attacks pigment-producing cells called melanocytes, creating areas that may look lighter than your natural skin tone, white or pink. It can affect every skin tone, and sometimes affects hair as well.
            </p>
            <p className="mt-5 text-base leading-relaxed text-foreground/80">
              Vitiligo is not contagious. Its course is unpredictable: patches may stay the same for years or change over time. Living with visible skin changes can also affect how a person feels, and every response to that experience is personal.
            </p>
            <p className="mt-5 text-base leading-relaxed text-foreground/80">
              Other conditions can also cause lighter patches, so a board-certified dermatologist is the right person to provide an accurate diagnosis. Choosing whether to seek treatment is a personal decision.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <ResourceLink href={AAD.overview}>AAD: Vitiligo overview</ResourceLink>
              <ResourceLink href={AAD.causes}>AAD: Causes</ResourceLink>
              <ResourceLink href={AAD.diagnosis}>AAD: Diagnosis</ResourceLink>
            </div>
          </div>
          <figure className="lg:justify-self-end">
            <div className="aspect-[4/5] overflow-hidden bg-secondary">
              <img
                src={understandingImage.url}
                alt="Studio portrait of a woman with vitiligo on her arms"
                width={1591}
                height={2400}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_48%]"
              />
            </div>
            <PhotoCredit href="https://www.pexels.com/photo/portrait-of-a-woman-with-vitiligo-4821438/" name="Polina Tankilevitch" />
          </figure>
        </div>
      </section>

      <section aria-labelledby="everyday-heading" className="bg-paper px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">02 · Everyday Skin Care</p>
            <h2 id="everyday-heading" className="mt-5 text-4xl leading-tight md:text-6xl">Care that starts with gentleness.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              A daily routine can support comfortable skin without trying to alter your natural pigmentation.
            </p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
            {care.map(({ icon: Icon, title: careTitle, text }, index) => (
              <article key={careTitle} className="bg-paper p-7 md:p-10">
                <div className="flex items-center justify-between">
                  <Icon size={27} strokeWidth={1.2} className="text-gold" aria-hidden="true" />
                  <span className="font-serif text-lg italic text-gold">0{index + 1}</span>
                </div>
                <h3 className="mt-7 text-3xl">{careTitle}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-foreground/75">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-7 text-sm leading-relaxed text-muted-foreground">
            Sun-care guidance: <ResourceLink href={AAD.selfCare}>American Academy of Dermatology vitiligo self-care</ResourceLink>
          </p>
        </div>
      </section>

      <section aria-labelledby="community-heading" className="bg-primary px-6 py-20 text-primary-foreground md:px-12 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow text-gold">03 · Our Community</p>
              <h2 id="community-heading" className="mt-5 text-4xl leading-tight md:text-6xl">Your skin. Your story.<br />Your choice.</h2>
            </div>
            <p className="max-w-xl leading-relaxed text-primary-foreground/80">
              There is no single way to experience vitiligo. Whether you show your skin, cover it, seek care or simply move through your day, your choices are yours. PURETÉ welcomes every expression of individuality without promising transformation or asking anyone to change.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
            <figure>
              <div className="aspect-[4/5] overflow-hidden bg-secondary">
                <img src={communityWomanImage.url} alt="Side-profile portrait of a woman with vitiligo touching her face" width={1600} height={2400} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <PhotoCredit href="https://www.pexels.com/photo/close-up-photo-of-an-alluring-woman-8644137/" name="Ron Lach" onDark />
            </figure>
            <figure className="md:mt-20">
              <div className="aspect-[4/5] overflow-hidden bg-secondary">
                <img src={communityManImage.url} alt="Street portrait of an older man with vitiligo in Varanasi" width={1600} height={2399} loading="lazy" className="h-full w-full object-cover object-[50%_38%]" />
              </div>
              <PhotoCredit href="https://www.pexels.com/photo/elderly-man-with-vitiligo-in-varanasi-street-market-35160839/" name="Mahmut Yılmaz" onDark />
            </figure>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-primary-foreground/60">
            Editorial photography celebrates real people living with vitiligo. The people pictured are not presenting product results or endorsing PURETÉ.
          </p>
        </div>
      </section>

      <section id="stay-connected" aria-labelledby="connected-heading" className="scroll-mt-24 bg-primary px-6 pb-24 text-primary-foreground md:px-12 md:pb-32">
        <div className="mx-auto max-w-[900px] border-t border-primary-foreground/25 pt-16 md:pt-20">
          <p className="eyebrow text-gold">04 · Stay Connected</p>
          <h2 id="connected-heading" className="mt-5 text-4xl leading-tight md:text-6xl">Be Part of Our Journey</h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-primary-foreground/80">
            We are exploring new skincare offerings inspired by our community. Join our interest list to receive updates about future product availability.
          </p>
          <VitiligoWaitlist />
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow text-center text-gold">05 · Frequently Asked Questions</p>
          <h2 id="faq-heading" className="mt-5 text-center text-4xl leading-tight md:text-6xl">A place for understanding.</h2>
          <div className="mt-12 border-t border-border">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group border-b border-border" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-2xl leading-tight">{faq.question}</span>
                  <span aria-hidden="true" className="text-3xl font-light text-gold transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-7 leading-relaxed text-foreground/75">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 bg-paper p-7 md:p-9">
            <h3 className="text-2xl">Medical disclaimer</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              This page provides general education, not medical advice, diagnosis or treatment. Always seek the advice of a dermatologist or another qualified health professional with questions about your skin or health. Never disregard professional advice because of information on this page.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <ResourceLink href={AAD.overview}>AAD vitiligo FAQs</ResourceLink>
              <ResourceLink href={AAD.selfCare}>AAD self-care resources</ResourceLink>
              <ResourceLink href={AAD.diagnosis}>AAD diagnosis resources</ResourceLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
