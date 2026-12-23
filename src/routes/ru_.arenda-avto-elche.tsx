import { createFileRoute } from "@tanstack/react-router";
import { ElchePage } from "@/components/elche-page";
import { elcheHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/arenda-avto-elche")({
  head: () => elcheHead("ru"),
  component: () => <ElchePage lang="ru" />,
});
