import { createFileRoute } from "@tanstack/react-router";
import { OrihuelaPage } from "@/components/orihuela-page";
import { orihuelaHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/arenda-avto-orihuela-kosta")({
  head: () => orihuelaHead("ru"),
  component: () => <OrihuelaPage lang="ru" />,
});
