import { createFileRoute } from "@tanstack/react-router";
import { BlogIndex } from "@/components/blog-index";
import { blogIndexHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/blog")({
  head: () => blogIndexHead("ru"),
  component: () => <BlogIndex lang="ru" />,
});
