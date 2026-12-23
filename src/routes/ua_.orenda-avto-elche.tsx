import { createFileRoute } from "@tanstack/react-router";
import { ElchePage } from "@/components/elche-page";
import { elcheHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/orenda-avto-elche")({
  head: () => elcheHead("ua"),
  component: () => <ElchePage lang="ua" />,
});
