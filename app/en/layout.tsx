import type { Metadata, Viewport } from "next";
import { RootShell } from "@/components/RootShell";
import { baseMetadata } from "@/lib/seo";
import { viewportConfig } from "@/lib/viewport";

export const metadata: Metadata = baseMetadata("en");
export const viewport: Viewport = viewportConfig;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
