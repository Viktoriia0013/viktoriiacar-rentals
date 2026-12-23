import { createFileRoute } from "@tanstack/react-router";
import { LongTermArticle } from "@/components/longterm-article";
import { longTermHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/blog_/long-term-car-rental-costa-blanca")({
  head: () => longTermHead("en"),
  component: () => <LongTermArticle lang="en" />,
});
