import { createFileRoute } from "@tanstack/react-router";
import { AirportPage } from "@/components/airport-page";
import { airportHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/car-rental-alicante-airport")({
  head: () => airportHead("en"),
  component: () => <AirportPage lang="en" />,
});
