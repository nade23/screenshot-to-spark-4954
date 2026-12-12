import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Pause, Play, ArrowUpRight } from "lucide-react";
import { getProduct, type Product } from "@/lib/products";
import { ProductImage } from "@/components/ProductImage";
import film1 from "@/assets/ritual-films/ritual-1.mp4.asset.json";
import film2 from "@/assets/ritual-films/ritual-2.mp4.asset.json";
import film3 from "@/assets/ritual-films/ritual-3.mp4.asset.json";
import film4 from "@/assets/ritual-films/ritual-4.mp4.asset.json";
import poster1 from "@/assets/ritual-films/ritual-1.jpg.asset.json";
import poster2 from "@/assets/ritual-films/ritual-2.jpg.asset.json";
import poster3 from "@/assets/ritual-films/ritual-3.jpg.asset.json";
import poster4 from "@/assets/ritual-films/ritual-4.jpg.asset.json";

const films = [
  { src: film3.url, poster: poster3.url, slug: "exfoliating-peeling-oil" },
  { src: film1.url, poster: poster1.url, slug: "papaya-glutathione-brightening-foam-body-wash" },
  { src: film2.url, poster: poster2.url, slug: "blue-nila-face-scrub" },
  { src: film4.url, poster: poster4.url, slug: "baobab-body-oil" },
];

function VideoProduct({ src, poster, product }: { src: string; poster: string; product: Product }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const manuallyPaused = useRef(false);
  const visible = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = Boolean(entry?.isIntersecting);
      if (entry?.isIntersecting && !reduced.matches && !manuallyPaused.current) {
        void video.play().then(() => {
          if (manuallyPaused.current || !visible.current) video.pause();
        }).catch(() => setPlaying(false));
      } else video.pause();
    }, { threshold: 0.25 });
    observer.observe(video);
    return () => { observer.disconnect(); video.pause(); };
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    manuallyPaused.current = !video.paused;
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <li className="w-[76vw] max-w-80 shrink-0 snap-center md:w-auto md:max-w-none">
      <div className="relative overflow-hidden rounded-t-lg bg-muted">
        <video ref={ref} aria-label={`Editorial skincare film — ${product.name} card`} muted loop playsInline preload="none"
          poster={poster} width={600} height={1080} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          className="aspect-[3/5] w-full object-cover">
          <source src={src} type="video/mp4" />
        </video>
        <button type="button" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} ${product.name} film`}
          className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-primary/90 text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
      </div>
      <Link to="/shop/$slug" params={{ slug: product.slug }} className="grid min-h-24 grid-cols-[3rem_minmax(0,1fr)_2.75rem] items-center gap-3 rounded-b-lg border border-border bg-paper px-3 py-3 focus-visible:outline-2 focus-visible:outline-ring">
        <span aria-hidden="true"><ProductImage product={product} compact /></span>
        <span className="min-w-0"><span className="block font-serif text-lg leading-tight">{product.name}</span><span className="mt-1 block text-xs underline underline-offset-4">Discover</span></span>
        <span className="flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </Link>
    </li>
  );
}

export function VideoProductRow() {
  return (
    <section aria-label="Skincare in motion" className="py-14 md:py-20">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="px-6 text-center font-serif text-3xl md:text-4xl">Skincare in motion</h2>
        <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:grid md:grid-cols-4 md:gap-5 md:px-12">
          {films.map((film) => {
            const product = getProduct(film.slug);
            return product ? <VideoProduct key={film.slug} src={film.src} poster={film.poster} product={product} /> : null;
          })}
        </ul>
      </div>
    </section>
  );
}