import { createFileRoute } from "@tanstack/react-router";
import { CityPage } from "@/components/city-page";
import { cityHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/arenda-avto-torrevieha")({
  head: () => cityHead("ru"),
  component: () => <CityPage lang="ru" />,
});
