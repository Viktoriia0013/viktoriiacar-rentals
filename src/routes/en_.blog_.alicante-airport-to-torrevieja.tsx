import { createFileRoute } from "@tanstack/react-router";
import { TransferArticle } from "@/components/transfer-article";
import { transferHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/blog_/alicante-airport-to-torrevieja")({
  head: () => transferHead("en"),
  component: () => <TransferArticle lang="en" />,
});
