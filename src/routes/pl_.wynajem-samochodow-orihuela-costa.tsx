import { createFileRoute } from "@tanstack/react-router";
import { OrihuelaPage } from "@/components/orihuela-page";
import { orihuelaHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/wynajem-samochodow-orihuela-costa")({
  head: () => orihuelaHead("pl"),
  component: () => <OrihuelaPage lang="pl" />,
});
