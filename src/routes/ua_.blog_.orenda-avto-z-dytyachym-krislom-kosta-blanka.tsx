import { createFileRoute } from "@tanstack/react-router";
import { ChildSeatArticle } from "@/components/childseat-article";
import { childSeatHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/blog_/orenda-avto-z-dytyachym-krislom-kosta-blanka")({
  head: () => childSeatHead("ua"),
  component: () => <ChildSeatArticle lang="ua" />,
});
