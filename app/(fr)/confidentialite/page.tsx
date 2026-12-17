import type { Metadata } from "next";
import { PrivacyContent } from "@/components/views/PrivacyContent";
import { altPaths, homeSeo, pageMetadata, seoFor } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...seoFor("fr").privacy,
  tr: "fr",
  alt: altPaths("privacy"),
});

export default function Page() {
  return <PrivacyContent />;
}
