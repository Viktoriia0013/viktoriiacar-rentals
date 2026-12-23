import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ua")({
  head: () => pageHead("ua"),
  component: () => <HomePage lang="ua" />,
});
