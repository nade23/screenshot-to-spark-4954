import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { Collection } from "@/components/ProductCard";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "The Collection — PURETÉ" },
      { name: "description", content: "The complete PURETÉ assortment of face and body care." },
      { property: "og:title", content: "The Collection — PURETÉ" },
      { property: "og:description", content: "The complete PURETÉ assortment of face and body care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Collection eyebrow="Shop" title="The Collection" intro="Considered essentials for hydrated, radiant, even-looking skin." items={products} />,
});
