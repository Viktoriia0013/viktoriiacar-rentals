import { createFileRoute } from "@tanstack/react-router";
import { LongTermArticle } from "@/components/longterm-article";
import { longTermHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/blog_/dovgostrokova-orenda-avto-kosta-blanka")({
  head: () => longTermHead("ua"),
  component: () => <LongTermArticle lang="ua" />,
});
