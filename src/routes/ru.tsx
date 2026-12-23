import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ru")({
  head: () => pageHead("ru"),
  component: () => <HomePage lang="ru" />,
});
