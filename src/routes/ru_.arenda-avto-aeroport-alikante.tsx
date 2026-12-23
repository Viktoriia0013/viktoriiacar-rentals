import { createFileRoute } from "@tanstack/react-router";
import { AirportPage } from "@/components/airport-page";
import { airportHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/arenda-avto-aeroport-alikante")({
  head: () => airportHead("ru"),
  component: () => <AirportPage lang="ru" />,
});
