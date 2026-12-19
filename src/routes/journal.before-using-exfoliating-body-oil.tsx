import { createFileRoute } from "@tanstack/react-router";
import { JournalArticle, journalHead } from "@/components/Journal";
import { posts } from "@/lib/journal";
export const Route = createFileRoute("/journal/before-using-exfoliating-body-oil")({
  staticData: { sitemap: true },
  head: () => journalHead(posts[2].path, posts[2].seo, posts[2].description, "article"),
  component: () => <JournalArticle index={2} />,
});
