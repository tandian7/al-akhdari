import type { Metadata } from "next";
import { AboutContent } from "@/components/views/AboutContent";
import { altPaths, pageMetadata, seoFor } from "@/lib/seo";

/** English only: the other translations link to the French page. */
export function generateStaticParams() {
  return [{ tr: "en" }];
}

export const dynamicParams = false;

export const metadata: Metadata = pageMetadata({
  ...seoFor("en").about,
  tr: "en",
  alt: altPaths("about"),
});

export default function Page() {
  return <AboutContent />;
}
