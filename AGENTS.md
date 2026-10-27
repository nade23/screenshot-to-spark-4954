<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Product facts live only in src/lib/products.ts; the AI product helper reads them server-side and must never invent product details.
- Owner access is via the admin role in user_roles (first signup becomes admin); shopper questions are written server-side only.
- Homepage and collections render the shared product catalog rather than separate product lists, so records and product links remain consistent across shopping views.
- HeroMedia renders a brand-color prelaunch display while packaging is unapproved; do not restore archived packaging posters or videos, so fictional products cannot appear during SSR or playback fallbacks.
- ProductComingSoon is the shared image-area display for catalog cards, product pages and search; retain product records and archived image references but never render them before real photography is approved.
- Stale code-chunk failures ("Importing a module script failed") are recovered by a one-time reload per URL (src/lib/chunk-reload.ts, wired in __root head + error boundary); keep the sessionStorage guard so it can never loop.
- Homepage-only campaign placements use CampaignImagePlaceholder until approved media is available; replace those placements rather than shared originals to avoid changing other pages or product images.

- Shopping panels use the shared Sheet primitive for focus trapping, Escape dismissal, and focus restoration; search reads only the shared catalog.
- Every bag addition must pass the shared canPurchase guard; Coming Soon or incomplete products cannot enter the bag.
- Sitemap URLs derive from route staticData decisions and the shared product catalog; exclude private sections and omit non-authoritative lastmod. Each content route owns its canonical and factual metadata.
