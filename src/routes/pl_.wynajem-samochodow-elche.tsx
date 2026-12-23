import { createFileRoute } from "@tanstack/react-router";
import { ElchePage } from "@/components/elche-page";
import { elcheHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/wynajem-samochodow-elche")({
  head: () => elcheHead("pl"),
  component: () => <ElchePage lang="pl" />,
});
