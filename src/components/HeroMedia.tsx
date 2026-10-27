export function HeroMedia() {
  return (
    <div className="h-[min(600px,calc(100svh-96px))] min-h-[470px] w-full bg-background md:h-[min(75svh,820px)] md:min-h-[560px]">
      <div className="absolute inset-x-6 bottom-32 flex flex-col items-center gap-4 text-primary md:inset-y-16 md:left-[55%] md:right-[6vw] md:justify-center md:border-l md:border-gold/40">
        <p className="font-serif text-4xl md:text-6xl">PURETÉ</p>
        <span aria-hidden="true" className="h-px w-12 bg-gold" />
        <p className="eyebrow">Coming Soon</p>
      </div>
    </div>
  );
}
