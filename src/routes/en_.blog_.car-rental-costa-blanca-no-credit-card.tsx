import { createFileRoute } from "@tanstack/react-router";
import { BlogArticle } from "@/components/blog-article";
import { articleHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/blog_/car-rental-costa-blanca-no-credit-card")({
  head: () => articleHead("en"),
  component: () => <BlogArticle lang="en" />,
});
