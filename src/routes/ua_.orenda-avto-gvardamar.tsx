import { createFileRoute } from "@tanstack/react-router";
import { GuardamarPage } from "@/components/guardamar-page";
import { guardamarHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/orenda-avto-gvardamar")({
  head: () => guardamarHead("ua"),
  component: () => <GuardamarPage lang="ua" />,
});
