import { createFileRoute } from "@tanstack/react-router";
import { LongTermArticle } from "@/components/longterm-article";
import { longTermHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/blog_/wynajem-auta-na-dlugi-termin-costa-blanca")({
  head: () => longTermHead("pl"),
  component: () => <LongTermArticle lang="pl" />,
});
