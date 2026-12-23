import { createFileRoute } from "@tanstack/react-router";
import { SeaterArticle } from "@/components/seater-article";
import { seaterHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/blog_/arenda-7-mestnogo-avto-kosta-blanka")({
  head: () => seaterHead("ru"),
  component: () => <SeaterArticle lang="ru" />,
});
