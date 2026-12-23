import { createFileRoute } from "@tanstack/react-router";
import { SeaterArticle } from "@/components/seater-article";
import { seaterHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/blog_/orenda-7-misnogo-avto-kosta-blanka")({
  head: () => seaterHead("ua"),
  component: () => <SeaterArticle lang="ua" />,
});
