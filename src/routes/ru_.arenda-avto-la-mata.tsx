import { createFileRoute } from "@tanstack/react-router";
import { LamataPage } from "@/components/lamata-page";
import { lamataHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/arenda-avto-la-mata")({
  head: () => lamataHead("ru"),
  component: () => <LamataPage lang="ru" />,
});
