import { useEffect, useRef, useState, type ReactNode } from "react";

/** Silent looping film that starts only when visible and never for reduced-motion visitors. */
export function CollectionFilm({ src, poster, children }: { src: string; poster: string; children?: ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    let attempts = 0;
    let retry: number | undefined;
    const start = () => {
      void video.play().catch(() => {
        // A slow first fetch can reject the first attempt; try a few times so the
        // film still begins on its own.
        if (attempts++ < 3) retry = window.setTimeout(start, 400);
        else setPlaying(false);
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || stopped) return;
      if (entry.isIntersecting) start();
      else video.pause();
    }, { threshold: 0.15 });
    observer.observe(video);
    return () => {
      observer.disconnect();
      if (retry) window.clearTimeout(retry);
    };
  }, [stopped]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      setStopped(false);
      void video.play();
    } else {
      setStopped(true);
      video.pause();
    }
  };

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-lg">
        <video
        ref={ref}
        aria-label="PURETÉ skincare film"
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        width={1920}
        height={1080}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="aspect-[3/4] w-full object-cover sm:aspect-video"
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className="absolute right-3 top-3 min-h-11 rounded-md bg-background/90 px-4 text-xs tracking-wide text-foreground underline underline-offset-4"
      >
        {playing ? "Pause video" : "Play video"}
      </button>
      </div>
      {children}
    </div>
  );
}
