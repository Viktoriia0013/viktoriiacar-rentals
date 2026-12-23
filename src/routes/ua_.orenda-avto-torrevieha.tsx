import { createFileRoute } from "@tanstack/react-router";
import { CityPage } from "@/components/city-page";
import { cityHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/orenda-avto-torrevieha")({
  head: () => cityHead("ua"),
  component: () => <CityPage lang="ua" />,
});
