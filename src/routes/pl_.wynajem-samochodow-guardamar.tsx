import { createFileRoute } from "@tanstack/react-router";
import { GuardamarPage } from "@/components/guardamar-page";
import { guardamarHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/wynajem-samochodow-guardamar")({
  head: () => guardamarHead("pl"),
  component: () => <GuardamarPage lang="pl" />,
});
