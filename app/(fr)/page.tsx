import type { Metadata } from "next";
import { HomeView } from "@/components/views/HomeView";
import { altPaths, pageMetadata, seoFor } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...seoFor("fr").home,
  lang: "fr",
  alt: altPaths("home"),
  type: "book",
  absoluteTitle: true,
});

export default function Home() {
  return <HomeView lang="fr" />;
}
