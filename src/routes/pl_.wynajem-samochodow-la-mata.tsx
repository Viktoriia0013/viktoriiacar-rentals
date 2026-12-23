import { createFileRoute } from "@tanstack/react-router";
import { LamataPage } from "@/components/lamata-page";
import { lamataHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/wynajem-samochodow-la-mata")({
  head: () => lamataHead("pl"),
  component: () => <LamataPage lang="pl" />,
});
