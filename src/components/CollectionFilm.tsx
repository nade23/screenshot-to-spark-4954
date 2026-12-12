import { useEffect, useRef, useState } from "react";

/** Silent looping film that starts only when visible and never for reduced-motion visitors. */
export function CollectionFilm({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || stopped) return;
      if (entry.isIntersecting) void video.play().catch(() => setPlaying(false));
      else video.pause();
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => observer.disconnect();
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
      <video
        ref={ref}
        aria-label="PURETÉ skincare film"
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        width={1920}
        height={1080}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="aspect-[4/5] w-full object-cover md:aspect-video"
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-4 right-4 min-h-11 bg-background/90 px-4 text-xs tracking-wide text-foreground underline underline-offset-4"
      >
        {playing ? "Pause video" : "Play video"}
      </button>
    </div>
  );
}
