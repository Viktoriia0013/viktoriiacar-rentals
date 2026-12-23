import { createFileRoute } from "@tanstack/react-router";
import { BlogArticle } from "@/components/blog-article";
import { articleHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/blog_/wynajem-auta-costa-blanca-bez-karty-kredytowej")({
  head: () => articleHead("pl"),
  component: () => <BlogArticle lang="pl" />,
});
