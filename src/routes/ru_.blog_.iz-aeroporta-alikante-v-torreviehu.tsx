import { createFileRoute } from "@tanstack/react-router";
import { TransferArticle } from "@/components/transfer-article";
import { transferHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/blog_/iz-aeroporta-alikante-v-torreviehu")({
  head: () => transferHead("ru"),
  component: () => <TransferArticle lang="ru" />,
});
