import { createFileRoute } from "@tanstack/react-router";
import { ParkingArticle } from "@/components/parking-article";
import { parkingHead } from "@/lib/seo";

export const Route = createFileRoute("/ua_/blog_/parkuvannya-v-torreviesi")({
  head: () => parkingHead("ua"),
  component: () => <ParkingArticle lang="ua" />,
});
