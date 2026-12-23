import { createFileRoute } from "@tanstack/react-router";
import { TransferArticle } from "@/components/transfer-article";
import { transferHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/blog_/z-aeroportu-alikante-v-torreviesu")({
  head: () => transferHead("ua"),
  component: () => <TransferArticle lang="ua" />,
});
