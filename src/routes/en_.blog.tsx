import { createFileRoute } from "@tanstack/react-router";
import { BlogIndex } from "@/components/blog-index";
import { blogIndexHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/blog")({
  head: () => blogIndexHead("en"),
  component: () => <BlogIndex lang="en" />,
});
