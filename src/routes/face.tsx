import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { Collection } from "@/components/ProductCard";

export const Route = createFileRoute("/face")({
  head: () => ({
    meta: [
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
