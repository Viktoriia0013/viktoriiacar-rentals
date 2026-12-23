import { createFileRoute } from "@tanstack/react-router";
import { CityPage } from "@/components/city-page";
import { cityHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/wynajem-samochodow-torrevieja")({
  head: () => cityHead("pl"),
  component: () => <CityPage lang="pl" />,
});
