import type { Metadata, Viewport } from "next";
import { RootShell } from "@/components/RootShell";
import { baseMetadata } from "@/lib/seo";
import { viewportConfig } from "@/lib/viewport";

export const metadata: Metadata = baseMetadata("fr");
export const viewport: Viewport = viewportConfig;

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
