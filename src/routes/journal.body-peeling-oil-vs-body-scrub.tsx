import { createFileRoute } from "@tanstack/react-router";
import { JournalArticle, journalHead } from "@/components/Journal";
import { posts } from "@/lib/journal";
export const Route = createFileRoute("/journal/body-peeling-oil-vs-body-scrub")({
  staticData: { sitemap: true },
  head: () => journalHead(posts[1].path, posts[1].seo, posts[1].description, "article"),
  component: () => <JournalArticle index={1} />,
});
