import type { Metadata } from "next";
import { HomeView } from "@/components/views/HomeView";
import { altPaths, homeSeo, pageMetadata, seoFor } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...homeSeo("fr"),
  tr: "fr",
  alt: altPaths("home"),
  type: "book",
  absoluteTitle: true,
});

export default function Home() {
  return <HomeView tr="fr" />;
}
