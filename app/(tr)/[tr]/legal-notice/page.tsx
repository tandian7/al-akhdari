import type { Metadata } from "next";
import { LegalContent } from "@/components/views/LegalContent";
import { altPaths, pageMetadata, seoFor } from "@/lib/seo";

/** English only: the other translations link to the French page. */
export function generateStaticParams() {
  return [{ tr: "en" }];
}

export const dynamicParams = false;

export const metadata: Metadata = pageMetadata({
  ...seoFor("en").legal,
  tr: "en",
  alt: altPaths("legal"),
});

export default function Page() {
  return <LegalContent />;
}
