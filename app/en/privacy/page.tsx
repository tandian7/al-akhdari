import type { Metadata } from "next";
import { PrivacyContent } from "@/components/views/PrivacyContent";
import { altPaths, pageMetadata, seoFor } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...seoFor("en").privacy,
  lang: "en",
  alt: altPaths("privacy"),
});

export default function Page() {
  return <PrivacyContent />;
}
