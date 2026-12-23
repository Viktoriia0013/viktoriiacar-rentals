import { createFileRoute } from "@tanstack/react-router";
import { GuardamarPage } from "@/components/guardamar-page";
import { guardamarHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/car-rental-guardamar")({
  head: () => guardamarHead("en"),
  component: () => <GuardamarPage lang="en" />,
});
