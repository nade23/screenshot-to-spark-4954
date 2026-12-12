import radiantTrio from "@/assets/radiant-trio.png.asset.json";

export function HeroMedia() {
  return (
    <div className="relative h-[min(640px,calc(100svh-96px))] min-h-[480px] w-full overflow-hidden bg-primary md:h-[min(88svh,900px)]">
      <img
        src={radiantTrio.url}
        alt="Three women with diverse skin tones featured in the PURETÉ inclusive skincare campaign."
        width={1536}
        height={1024}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-primary/95 via-primary/45 to-transparent md:from-primary/80 md:via-primary/10" />
    </div>
  );
}
