import type { Metadata } from "next";
import { HomeView } from "@/components/views/HomeView";
import { altPaths, pageMetadata, seoFor } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...seoFor("en").home,
  lang: "en",
  alt: altPaths("home"),
  type: "book",
  absoluteTitle: true,
});

export default function Home() {
  return <HomeView lang="en" />;
}
