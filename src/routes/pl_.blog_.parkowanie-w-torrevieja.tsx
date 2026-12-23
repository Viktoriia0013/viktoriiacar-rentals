import { createFileRoute } from "@tanstack/react-router";
import { ParkingArticle } from "@/components/parking-article";
import { parkingHead } from "@/lib/seo";

export const Route = createFileRoute("/pl_/blog_/parkowanie-w-torrevieja")({
  head: () => parkingHead("pl"),
  component: () => <ParkingArticle lang="pl" />,
});
