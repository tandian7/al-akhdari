import type { Metadata } from "next";
import { LegalContent } from "@/components/views/LegalContent";
import { altPaths, homeSeo, pageMetadata, seoFor } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...seoFor("fr").legal,
  tr: "fr",
  alt: altPaths("legal"),
});

export default function Page() {
  return <LegalContent />;
}
