import { createFileRoute } from "@tanstack/react-router";
import { ParkingArticle } from "@/components/parking-article";
import { parkingHead } from "@/lib/seo";

export const Route = createFileRoute("/en_/blog_/parking-in-torrevieja")({
  head: () => parkingHead("en"),
  component: () => <ParkingArticle lang="en" />,
});
