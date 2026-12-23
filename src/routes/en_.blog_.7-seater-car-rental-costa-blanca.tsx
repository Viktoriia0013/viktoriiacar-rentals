import { createFileRoute } from "@tanstack/react-router";
import { SeaterArticle } from "@/components/seater-article";
import { seaterHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/blog_/7-seater-car-rental-costa-blanca")({
  head: () => seaterHead("en"),
  component: () => <SeaterArticle lang="en" />,
});
