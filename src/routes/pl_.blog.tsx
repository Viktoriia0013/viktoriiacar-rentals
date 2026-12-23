import { createFileRoute } from "@tanstack/react-router";
import { BlogIndex } from "@/components/blog-index";
import { blogIndexHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/blog")({
  head: () => blogIndexHead("pl"),
  component: () => <BlogIndex lang="pl" />,
});
