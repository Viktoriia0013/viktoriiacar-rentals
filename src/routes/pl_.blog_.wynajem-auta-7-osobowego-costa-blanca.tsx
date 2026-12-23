import { createFileRoute } from "@tanstack/react-router";
import { SeaterArticle } from "@/components/seater-article";
import { seaterHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/blog_/wynajem-auta-7-osobowego-costa-blanca")({
  head: () => seaterHead("pl"),
  component: () => <SeaterArticle lang="pl" />,
});
