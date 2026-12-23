import { createFileRoute } from "@tanstack/react-router";
import { BlogArticle } from "@/components/blog-article";
import { articleHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/blog_/orenda-avto-kosta-blanka-bez-blokuvannya-kartky")({
  head: () => articleHead("ua"),
  component: () => <BlogArticle lang="ua" />,
});
