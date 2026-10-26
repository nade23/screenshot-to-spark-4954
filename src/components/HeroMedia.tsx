import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroWide from "@/assets/hero-wide.jpg";
import heroPortrait from "@/assets/hero-portrait.jpg";
import desktopVideo from "@/assets/videos/hero-desktop.mp4.asset.json";
import mobileVideo from "@/assets/videos/hero-mobile.mp4.asset.json";
import desktopWebm from "@/assets/videos/hero-desktop.webm.asset.json";
import mobileWebm from "@/assets/videos/hero-mobile.webm.asset.json";

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<{ url: string; poster: string } | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 768px)");
    const update = () => {
      const supportsMp4 = document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E"') !== "";
      setReady(false);
      setFailed(false);
      setPaused(false);
      setSource(motion.matches ? null : desktop.matches
        ? { url: supportsMp4 ? desktopVideo.url : desktopWebm.url, poster: heroWide }
        : { url: supportsMp4 ? mobileVideo.url : mobileWebm.url, poster: heroPortrait });
    };
    update();
    motion.addEventListener("change", update);
    desktop.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      desktop.removeEventListener("change", update);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setFailed(true));
    else video.pause();
  };

  return (
    <>
      <picture>
        <source media="(min-width: 768px)" srcSet={heroWide} />
        <img src={heroPortrait} alt="PURETÉ serum on travertine stone in soft morning light"
          width={1088} height={1360} fetchPriority="high"
          className="h-[min(600px,calc(100svh-96px))] min-h-[470px] w-full object-cover object-top md:h-[min(75svh,820px)] md:min-h-[560px] md:object-center" />
      </picture>
      {source && !failed && (
        <video key={source.url} ref={videoRef} src={source.url} poster={source.poster}
          autoPlay muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_40%] md:object-center ${ready ? "opacity-100" : "opacity-0"}`}
          onCanPlay={() => videoRef.current?.play().catch(() => setFailed(true))}
          onPlaying={() => { setReady(true); setPaused(false); }}
          onPause={() => setPaused(true)} onError={() => setFailed(true)} />
      )}
      <div aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(to_top,var(--color-paper)_4%,color-mix(in_srgb,var(--color-paper)_70%,transparent)_36%,transparent_80%)] md:hidden" />
      {source && ready && !failed && (
        <Button variant="ghost" size="icon" onClick={togglePlayback}
          aria-label={paused ? "Play campaign video" : "Pause campaign video"}
          title={paused ? "Play campaign video" : "Pause campaign video"}
          className="absolute bottom-2 left-2 z-10 h-7 w-7 bg-background/90 text-foreground md:bottom-5 md:left-auto md:right-5 md:h-9 md:w-9">
          {paused ? <Play strokeWidth={1.4} /> : <Pause strokeWidth={1.4} />}
        </Button>
      )}
    </>
  );
}