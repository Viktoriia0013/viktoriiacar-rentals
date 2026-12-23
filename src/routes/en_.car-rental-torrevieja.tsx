import { createFileRoute } from "@tanstack/react-router";
import { CityPage } from "@/components/city-page";
import { cityHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/car-rental-torrevieja")({
  head: () => cityHead("en"),
  component: () => <CityPage lang="en" />,
});
