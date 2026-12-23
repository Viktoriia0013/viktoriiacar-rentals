import { createFileRoute } from "@tanstack/react-router";
import { BlogArticle } from "@/components/blog-article";
import { articleHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/blog_/arenda-avto-kosta-blanka-bez-blokirovki-karty")({
  head: () => articleHead("ru"),
  component: () => <BlogArticle lang="ru" />,
});
