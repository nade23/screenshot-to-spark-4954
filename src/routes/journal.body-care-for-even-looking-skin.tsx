import { createFileRoute } from "@tanstack/react-router";
import { JournalArticle, journalHead } from "@/components/Journal";
import { posts } from "@/lib/journal";
export const Route = createFileRoute("/journal/body-care-for-even-looking-skin")({
  staticData: { sitemap: true },
  head: () => journalHead(posts[4].path, posts[4].seo, posts[4].description, "article"),
  component: () => <JournalArticle index={4} />,
});
