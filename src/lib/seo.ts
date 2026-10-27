export const SITE_ORIGIN = "https://screenshot-to-spark-4954.lovable.app";
export const pageURL = (path: string) => new URL(path, SITE_ORIGIN).href;
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PURETÉ",
  url: SITE_ORIGIN,
};
