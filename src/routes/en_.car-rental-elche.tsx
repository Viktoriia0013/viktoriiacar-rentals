import { createFileRoute } from "@tanstack/react-router";
import { ElchePage } from "@/components/elche-page";
import { elcheHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/car-rental-elche")({
  head: () => elcheHead("en"),
  component: () => <ElchePage lang="en" />,
});
