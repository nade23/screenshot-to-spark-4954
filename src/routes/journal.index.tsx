import { createFileRoute } from "@tanstack/react-router";
import { JournalIndex, journalHead } from "@/components/Journal";

export const Route = createFileRoute("/journal/")({
  staticData: { sitemap: true },
  head: () => journalHead("/journal", "The PURETÉ Journal | Body Care Guides", "Explore body care guides on exfoliation, salicylic acid and building a routine for more even-looking skin.", "website"),
  component: JournalIndex,
});
