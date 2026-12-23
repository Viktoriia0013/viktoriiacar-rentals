import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/pl")({
  head: () => pageHead("pl"),
  component: () => <HomePage lang="pl" />,
});
