import { createFileRoute } from "@tanstack/react-router";
import { JournalArticle, journalHead } from "@/components/Journal";
import { posts } from "@/lib/journal";
export const Route = createFileRoute("/journal/what-is-body-peeling-oil")({
  staticData: { sitemap: true },
  head: () => journalHead(posts[0].path, posts[0].seo, posts[0].description, "article"),
  component: () => <JournalArticle index={0} />,
});
