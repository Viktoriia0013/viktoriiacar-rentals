import { createFileRoute } from "@tanstack/react-router";
import { OrihuelaPage } from "@/components/orihuela-page";
import { orihuelaHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/orenda-avto-orihuela-kosta")({
  head: () => orihuelaHead("ua"),
  component: () => <OrihuelaPage lang="ua" />,
});
