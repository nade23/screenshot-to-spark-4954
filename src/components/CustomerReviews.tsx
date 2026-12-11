import { useEffect, useState } from "react";

/**
 * Real customer reviews supplied by the store owner, quoted verbatim.
 * No portraits: the image links she sent point at stock-library photos
 * (iStock-…), so no real customer's face is attached to a real quote.
 */
const reviews = [
  {
    name: "Marie T.",
    location: "Houston",
    quote: "Lustra Face Cream is a glow-up in a jar. My skin tone evened out and feels baby-soft!",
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
          <figure
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${reviews.length}`}
          >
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
        <p className="mt-3 text-xs text-muted-foreground">
          Individual customer experiences. Results may vary.
        </p>
      </div>
    </section>
  );
}
