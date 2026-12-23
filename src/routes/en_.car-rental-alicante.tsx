import { createFileRoute } from "@tanstack/react-router";
import { AlicantePage } from "@/components/alicante-page";
import { alicanteHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/car-rental-alicante")({
  head: () => alicanteHead("en"),
  component: () => <AlicantePage lang="en" />,
});
