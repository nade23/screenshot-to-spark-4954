import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { Collection } from "@/components/ProductCard";

export const Route = createFileRoute("/body")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/body") }],
    meta: [
      { property: "og:url", content: pageURL("/body") },
      { title: "Body — PURETÉ" },
      { name: "description", content: "PURETÉ body care for soft, cared-for skin." },
      { property: "og:title", content: "Body — PURETÉ" },
      { property: "og:description", content: "PURETÉ body care for soft, cared-for skin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Collection eyebrow="Body" title="For the body" items={products.filter((p) => p.category === "body")} />,
});
