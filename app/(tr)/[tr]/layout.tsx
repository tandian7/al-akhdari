import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
// Fonts of the translations in African scripts. Split by Unicode range: a browser
// downloads them only on pages that hold Adlam or N'Ko text.
import "@fontsource/noto-sans-adlam/400.css";
import "@fontsource/noto-sans-nko/400.css";
import { RootShell } from "@/components/RootShell";
import { baseMetadata } from "@/lib/seo";
import { LIVE, liveBySlug } from "@/lib/translations";
import { viewportConfig } from "@/lib/viewport";

/**
 * Root layout of every translation but French (at the root of the site): /en/, and
 * /wolof/, /fulfulde/, /adlam/, /nko/ once online. English is always online, so this
 * route always has pages, as the static export requires.
 */
export function generateStaticParams() {
  return LIVE.filter((t) => t.slug !== "").map((t) => ({ tr: t.slug }));
}

export const dynamicParams = false;
export const viewport: Viewport = viewportConfig;

export async function generateMetadata({ params }: { params: Promise<{ tr: string }> }): Promise<Metadata> {
  const t = liveBySlug((await params).tr);
  return t ? baseMetadata(t.code) : {};
}

export default async function TranslationLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ tr: string }>;
}) {
  const t = liveBySlug((await params).tr);
  if (!t) notFound();
  return <RootShell tr={t.code}>{children}</RootShell>;
}
