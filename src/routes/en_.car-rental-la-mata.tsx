import { createFileRoute } from "@tanstack/react-router";
import { LamataPage } from "@/components/lamata-page";
import { lamataHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/car-rental-la-mata")({
  head: () => lamataHead("en"),
  component: () => <LamataPage lang="en" />,
});
