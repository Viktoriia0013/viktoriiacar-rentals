import { createFileRoute } from "@tanstack/react-router";
import { TransferArticle } from "@/components/transfer-article";
import { transferHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/blog_/z-lotniska-alicante-do-torrevieja")({
  head: () => transferHead("pl"),
  component: () => <TransferArticle lang="pl" />,
});
