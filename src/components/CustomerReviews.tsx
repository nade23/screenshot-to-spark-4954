import { useEffect, useState } from "react";
import reviewIllustration01 from "@/assets/reviews/review-illustration-01.jpg.asset.json";
import reviewIllustration02 from "@/assets/reviews/review-illustration-02.jpg.asset.json";
import reviewIllustration03 from "@/assets/reviews/review-illustration-03.jpg.asset.json";

/**
 * Real customer reviews supplied by the store owner, quoted verbatim.
 * The three photographs she sent are stock-library model portraits, so they
 * appear only as a labelled illustrative band: no stock face is ever shown as
 * the portrait of a named customer.
 */
const reviews = [
  {
    name: "Marie T.",
    location: "Houston",
    quote: "Purete Face Cream is a glow-up in a jar. My skin tone evened out and feels baby-soft!",
  },
  {
    name: "Sasha B.",
    location: "Phoenix",
    quote: "I’ve never used anything this lightweight yet effective. No breakouts, just glow.",
  },
  {
    name: "Alina M.",
    location: "Atlanta",
    quote: "Within a week, I saw results. Smooth, clear, even-toned — I’m impressed!",
  },
];

/** Stock-library portraits, used only as labelled illustrative photography. */
const illustrations = [
  {
    src: reviewIllustration01.url,
    alt: "Woman with curly hair and a patterned headband smiling outdoors in warm sunlight.",
    width: 725,
    height: 481,
  },
  {
    src: reviewIllustration02.url,
    alt: "Woman with shoulder-length brown hair looking over her shoulder against a soft outdoor background.",
    width: 375,
    height: 370,
  },
  {
    src: reviewIllustration03.url,
    alt: "Woman with dark curly hair gathered up, smiling upward outdoors among green foliage.",
    width: 723,
    height: 482,
  },
];

export function CustomerReviews() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const review = reviews[index];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const stopForReducedMotion = () => {
      if (preference.matches) setPlaying(false);
    };
    preference.addEventListener("change", stopForReducedMotion);
    return () => preference.removeEventListener("change", stopForReducedMotion);
  }, []);

  useEffect(() => {
    if (!playing || reviews.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing]);

  if (!review) return null;

  return (
    <section
      aria-label="Customer reviews"
      aria-roledescription="carousel"
      className="border-y border-gold/25 bg-paper px-6 py-16 text-center md:py-24"
    >
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow text-gold">Reviews</p>
        <h2 className="mt-4 text-3xl md:text-5xl">What our customers say</h2>
        <div aria-live={playing ? "off" : "polite"} aria-atomic="true" className="mt-8">
          <figure role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${reviews.length}`}>
            <span
              aria-hidden="true"
              className="mx-auto flex size-20 items-center justify-center rounded-full border border-gold/40 bg-background font-serif text-3xl text-primary"
            >
              {review.name.charAt(0)}
            </span>
            <blockquote className="mx-auto mt-6 min-h-28 max-w-lg font-serif text-2xl italic leading-snug md:text-3xl">
              &ldquo;{review.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm tracking-wide text-muted-foreground">
              {review.name} · {review.location}
            </figcaption>
          </figure>
        </div>
        <div className="mt-7 flex justify-center gap-1" aria-label="Choose a customer review">
          {reviews.map((item, position) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show review from ${item.name}`}
              aria-pressed={position === index}
              onClick={() => {
                setPlaying(false);
                setIndex(position);
              }}
              className="flex size-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span
                aria-hidden="true"
                className={`size-2.5 rounded-full ${position === index ? "bg-primary" : "border border-primary/50"}`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}
          className="min-h-11 px-4 text-xs underline underline-offset-4"
        >
          {playing ? "Pause reviews" : "Play reviews"}
        </button>
        <p className="mt-3 text-xs text-muted-foreground">Individual customer experiences. Results may vary.</p>
        <div aria-label="Illustrative photography" className="mt-10">
          <ul className="flex justify-center gap-3">
            {illustrations.map((item) => (
              <li key={item.src}>
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="size-20 rounded-full border border-gold/40 object-cover object-center md:size-24"
                />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">Illustrative photography</p>
        </div>
      </div>
    </section>
  );
}
