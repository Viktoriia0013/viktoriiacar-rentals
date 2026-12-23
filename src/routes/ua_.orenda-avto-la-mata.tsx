import { createFileRoute } from "@tanstack/react-router";
import { LamataPage } from "@/components/lamata-page";
import { lamataHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/orenda-avto-la-mata")({
  head: () => lamataHead("ua"),
  component: () => <LamataPage lang="ua" />,
});
