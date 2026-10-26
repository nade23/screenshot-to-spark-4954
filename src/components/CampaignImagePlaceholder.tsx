import { ImageIcon } from "lucide-react";

type CampaignImagePlaceholderProps = {
  casting: string;
  label: string;
  className: string;
};

export function CampaignImagePlaceholder({ casting, label, className }: CampaignImagePlaceholderProps) {
  return (
    <div role="img" aria-label={`${label}: ${casting}. Campaign photograph awaiting approval.`} className={`relative flex items-center justify-center overflow-hidden bg-muted text-foreground ${className}`}>
      <div className="absolute inset-5 border border-gold/40 md:inset-8" aria-hidden="true" />
      <div className="relative max-w-sm px-10 py-12 text-center">
        <ImageIcon className="mx-auto mb-6 size-6 text-gold" strokeWidth={1} aria-hidden="true" />
        <p className="eyebrow text-muted-foreground">Campaign photograph pending</p>
        <p className="mt-5 font-serif text-[1.9rem] leading-tight md:text-[2.4rem]">{casting}</p>
        <p className="mt-6 text-xs text-muted-foreground">Awaiting approved photography</p>
      </div>
    </div>
  );
}