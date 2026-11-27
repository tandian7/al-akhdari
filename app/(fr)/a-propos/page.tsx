import type { Metadata } from "next";
import { AboutContent } from "@/components/views/AboutContent";
import { altPaths, pageMetadata, seoFor } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...seoFor("fr").about,
  lang: "fr",
  alt: altPaths("about"),
});

export default function Page() {
  return <AboutContent />;
}
