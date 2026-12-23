import { createFileRoute } from "@tanstack/react-router";
import { LongTermArticle } from "@/components/longterm-article";
import { longTermHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/blog_/dolgosrochnaya-arenda-avto-kosta-blanka")({
  head: () => longTermHead("ru"),
  component: () => <LongTermArticle lang="ru" />,
});
