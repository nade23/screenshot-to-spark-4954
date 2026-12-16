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
- Homepage and collections render the shared product catalog, so records and links stay consistent across shopping views.
- Homepage grid renders homepageProducts, a slug-ordered view of shared catalog records, so merchandising changes do not alter collection, search or featured-film ordering.
- SHOW_KIT_COLLECTIONS (src/lib/storefront.ts) gates kits on homepage, nav and shop; kit views render shared catalog records and omit missing sections, so facts are never invented.
- HeroMedia shows the owner-supplied campaign photo (radiant-trio) full-bleed with the headline overlaid; never restore archived packaging posters or videos, so fictional products cannot appear.
- ProductImage and ProductGallery render only the active catalog’s owner-approved local WebP originals in public/products, in filename order with 01 covers, except Night Repair Facial Oil (04-vanity) and Strong Dark Knuckle Serum (04-sunlight), whose sunlit counter shots lead so every cover shares one setting; ProductComingSoon is the missing-photo fallback. Preserve archived records in src/lib/archived-products.ts and earlier assets without rendering them, so unrelated historical packaging never reappears.
- ProductGallery uses a native scroll-snap track and aria-pressed thumbnail buttons synchronized on scroll, so keyboard selection and mobile swipe use the same uncropped photographs.
- Stale code-chunk failures ("Importing a module script failed") are recovered by a one-time reload per URL (src/lib/chunk-reload.ts, wired in __root head + error boundary); keep the sessionStorage guard so it can never loop.
- Homepage campaign changes target only their requested placement: HeroMedia retains the trio photo and The Ritual uses an active-catalog application photograph, so other campaign sections stay untouched.
- CustomerReviews rotates the owner's own customer quotes (same customers as her Lustra store), with her Code-Editor wording kept as she wrote it; visible pause and dot selection stop rotation, reduced motion prevents automatic playback, and no photograph renders in the reviews section at all — the supplied stock-library portraits were removed at her request and must not return.

- Shopping panels use the shared Sheet primitive for focus trapping, Escape dismissal, and focus restoration; search reads only the shared catalog.
- SiteFooter keeps navigation in Explore, Customer Care, and Policies groups with a compact brand block; preserve every trust link and the confirmed support address so phone visitors can find help without a long footer.
- Shopify commerce is isolated in src/lib/shopify.ts and cart-store.ts; purchases require an exact catalog-to-Shopify product match, approved images/size, matching USD price and available single variant, so archived or unconfirmed products cannot be sold. Preserve local owner-approved photos and factual copy.
- Cart mutations use Shopify Storefront API 2026-10; persist only the opaque Shopify cart pointer and resync on mount, drawer open and tab return, so Shopify remains authoritative. Never construct checkout permalinks; checkout opens the returned HTTPS URL in a new tab with channel=online_store after the unchecked final-sale agreement is recorded as cart attributes.
- Keep SHOPIFY_CHECKOUT_READY true only while checkout.pureteskin.com remains Shopify's primary domain and its checkout page is verified in a browser; flip it back to false if checkout URLs return to the main PURETÉ domain. The main domain must serve the Lovable website, not Shopify checkout redirects.
- Sitemap URLs derive from route staticData decisions and the shared product catalog; exclude private sections and omit non-authoritative lastmod. Each content route owns its canonical and factual metadata. SITE_ORIGIN in src/lib/seo.ts (the production custom domain) is the only origin for the sitemap, canonicals, og:url and structured data, guarded by src/test/sitemap.test.ts; never use a preview or lovable.app host, because Search Console rejects off-property URLs.

- The homepage featured product cards remain on the bottom edge of the collection film after the full-collection link; keep HeroMedia and the shared catalog unchanged. CollectionFilm plays muted and looped only while visible, has a visible pause button, and stays still for reduced-motion visitors.
- The photograph below the homepage kit collections reads the Bright Start AM kit image by stable slug from the shared catalog and shows it uncropped without the old facial-scrub hotspots, so the placement stays consistent with the approved kit photo.
- VideoProductRow keeps uploaded editorial films in a four-column desktop row and mobile snap track, with shared-catalog discovery cards underneath; each film pauses offscreen, respects reduced motion, and has its own pause control. Do not imply the footage demonstrates the linked product or enable purchasing.
- Google Analytics starts in the browser from the GOOGLE_ANALYTICS_MEASUREMENT_ID secret returned by src/lib/analytics.functions.ts; never hardcode the measurement ID, keep events sent before it arrives queued in src/lib/analytics.ts, and never add a page_view on route changes because GA4 enhanced measurement already covers them.
- The educational /vitiligo route is separate from commerce: its public server function stores only normalized email and explicit consent in vitiligo_waitlist, notifies the project owner, and exposes rows only to admins in the private inbox; never add medical fields or product purchasing to this page.
- Product JSON-LD (src/lib/product-schema.ts) uses only the loader’s live store offer; omit it when absent or mismatched, never guess.
- The store's Lovable sales channel rejects Shopify Bundles products ("does not support bundle products"), so the website cannot list or add a bundle to the bag; sell kits through ordinary products or their component lines instead.
- Kits sell as their own store listings mapped in shopifyKitIds (src/lib/shopify.ts); kitOffer is the single decision for kit price match and In Stock / Sold Out (kit listing and every component must be available), and KitPurchase never shows a quantity, so kit and product purchase rules cannot drift apart.
