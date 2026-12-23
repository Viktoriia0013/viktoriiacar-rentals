import { createFileRoute } from "@tanstack/react-router";
import { AirportPage } from "@/components/airport-page";
import { airportHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/wynajem-samochodow-lotnisko-alicante")({
  head: () => airportHead("pl"),
  component: () => <AirportPage lang="pl" />,
});
