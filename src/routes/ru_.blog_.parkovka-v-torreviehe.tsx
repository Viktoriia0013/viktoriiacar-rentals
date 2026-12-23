import { createFileRoute } from "@tanstack/react-router";
import { ParkingArticle } from "@/components/parking-article";
import { parkingHead } from "@/lib/seo";

export const Route = createFileRoute("/ru_/blog_/parkovka-v-torreviehe")({
  head: () => parkingHead("ru"),
  component: () => <ParkingArticle lang="ru" />,
});
