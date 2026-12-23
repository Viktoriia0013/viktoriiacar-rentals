import { createFileRoute } from "@tanstack/react-router";
import { ChildSeatArticle } from "@/components/childseat-article";
import { childSeatHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/blog_/arenda-avto-s-detskim-kreslom-kosta-blanka")({
  head: () => childSeatHead("ru"),
  component: () => <ChildSeatArticle lang="ru" />,
});
