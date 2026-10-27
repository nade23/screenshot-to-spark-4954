/** No packshots are displayed until real product photography is approved. */
export function ProductComingSoon({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex aspect-[4/5] w-full items-center justify-center bg-paper p-3 text-center text-primary">
      <div className={`flex h-full w-full flex-col items-center justify-center border border-gold/40 ${compact ? "gap-2" : "gap-5 px-3"}`}>
        <span aria-hidden="true" className={compact ? "font-serif text-xl" : "font-serif text-[1.75rem] md:text-4xl"}>{compact ? "P" : "PURETÉ"}</span>
        <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
        {!compact && <span className="text-xs uppercase text-primary">Coming Soon</span>}
      </div>
    </div>
  );
}