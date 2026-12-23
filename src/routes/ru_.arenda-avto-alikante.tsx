import { createFileRoute } from "@tanstack/react-router";
import { AlicantePage } from "@/components/alicante-page";
import { alicanteHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/arenda-avto-alikante")({
  head: () => alicanteHead("ru"),
  component: () => <AlicantePage lang="ru" />,
});
