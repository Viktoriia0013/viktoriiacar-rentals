import { createFileRoute } from "@tanstack/react-router";
import { OrihuelaPage } from "@/components/orihuela-page";
import { orihuelaHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/car-rental-orihuela-costa")({
  head: () => orihuelaHead("en"),
  component: () => <OrihuelaPage lang="en" />,
});
