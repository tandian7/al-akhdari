import type { Metadata } from "next";
import { LegalContent } from "@/components/views/LegalContent";
import { altPaths, pageMetadata, seoFor } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...seoFor("en").legal,
  lang: "en",
  alt: altPaths("legal"),
});

export default function Page() {
  return <LegalContent />;
}
