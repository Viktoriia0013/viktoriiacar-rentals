import { createFileRoute } from "@tanstack/react-router";
import { BlogIndex } from "@/components/blog-index";
import { blogIndexHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/blog")({
  head: () => blogIndexHead("ua"),
  component: () => <BlogIndex lang="ua" />,
});
