import { createFileRoute } from "@tanstack/react-router";
import { AlicantePage } from "@/components/alicante-page";
import { alicanteHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/orenda-avto-alikante")({
  head: () => alicanteHead("ua"),
  component: () => <AlicantePage lang="ua" />,
});
