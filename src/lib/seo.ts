// The one public address for canonicals, share tags, structured data and the sitemap.
// Never a preview or *.lovable.app address: Google rejects sitemap URLs on another host.
export const SITE_ORIGIN = "https://pureteskin.com";
export const pageURL = (path: string) => new URL(path, SITE_ORIGIN).href;
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PURETÉ",
  url: SITE_ORIGIN,
};
