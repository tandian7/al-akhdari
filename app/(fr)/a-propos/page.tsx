import type { Metadata } from "next";
import { AboutContent } from "@/components/views/AboutContent";
import { altPaths, homeSeo, pageMetadata, seoFor } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...seoFor("fr").about,
  tr: "fr",
  alt: altPaths("about"),
});

export default function Page() {
  return <AboutContent />;
}
