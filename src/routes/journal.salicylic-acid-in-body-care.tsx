import { createFileRoute } from "@tanstack/react-router";
import { JournalArticle, journalHead } from "@/components/Journal";
import { posts } from "@/lib/journal";
export const Route = createFileRoute("/journal/salicylic-acid-in-body-care")({
  staticData: { sitemap: true },
  head: () => journalHead(posts[3].path, posts[3].seo, posts[3].description, "article"),
  component: () => <JournalArticle index={3} />,
});
