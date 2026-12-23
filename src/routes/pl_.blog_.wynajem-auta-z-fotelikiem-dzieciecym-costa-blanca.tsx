import { createFileRoute } from "@tanstack/react-router";
import { ChildSeatArticle } from "@/components/childseat-article";
import { childSeatHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/blog_/wynajem-auta-z-fotelikiem-dzieciecym-costa-blanca")({
  head: () => childSeatHead("pl"),
  component: () => <ChildSeatArticle lang="pl" />,
});
