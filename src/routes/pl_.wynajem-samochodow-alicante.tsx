import { createFileRoute } from "@tanstack/react-router";
import { AlicantePage } from "@/components/alicante-page";
import { alicanteHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/wynajem-samochodow-alicante")({
  head: () => alicanteHead("pl"),
  component: () => <AlicantePage lang="pl" />,
});
