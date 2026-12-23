import { createFileRoute } from "@tanstack/react-router";
import { GuardamarPage } from "@/components/guardamar-page";
import { guardamarHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/arenda-avto-gvardamar")({
  head: () => guardamarHead("ru"),
  component: () => <GuardamarPage lang="ru" />,
});
