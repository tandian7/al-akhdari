import type { Metadata } from "next";
import { PrivacyContent } from "@/components/views/PrivacyContent";
import { altPaths, pageMetadata, seoFor } from "@/lib/seo";

/** English only: the other translations link to the French page. */
export function generateStaticParams() {
  return [{ tr: "en" }];
}

export const dynamicParams = false;

export const metadata: Metadata = pageMetadata({
  ...seoFor("en").privacy,
  tr: "en",
  alt: altPaths("privacy"),
});

export default function Page() {
  return <PrivacyContent />;
}
