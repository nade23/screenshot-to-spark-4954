import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { Collection } from "@/components/ProductCard";

export const Route = createFileRoute("/face")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/face") }],
    meta: [
      { property: "og:url", content: pageURL("/face") },
      { title: "Face — PURETÉ" },
      { name: "description", content: "PURETÉ face care for hydrated, radiant-looking skin." },
      { property: "og:title", content: "Face — PURETÉ" },
      { property: "og:description", content: "PURETÉ face care for hydrated, radiant-looking skin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Collection eyebrow="Face" title="For the face" items={products.filter((p) => p.category === "face")} />,
});
