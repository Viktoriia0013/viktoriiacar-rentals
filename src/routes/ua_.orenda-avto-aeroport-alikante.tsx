import { createFileRoute } from "@tanstack/react-router";
import { AirportPage } from "@/components/airport-page";
import { airportHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/orenda-avto-aeroport-alikante")({
  head: () => airportHead("ua"),
  component: () => <AirportPage lang="ua" />,
});
