import { createFileRoute } from "@tanstack/react-router";
import { ChildSeatArticle } from "@/components/childseat-article";
import { childSeatHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/blog_/car-rental-costa-blanca-free-child-seat")({
  head: () => childSeatHead("en"),
  component: () => <ChildSeatArticle lang="en" />,
});
