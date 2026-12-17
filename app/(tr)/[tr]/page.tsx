import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/components/views/HomeView";
import { altPaths, homeSeo, pageMetadata } from "@/lib/seo";
import { LIVE, liveBySlug } from "@/lib/translations";

export function generateStaticParams() {
  return LIVE.filter((t) => t.slug !== "").map((t) => ({ tr: t.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ tr: string }> }): Promise<Metadata> {
  const t = liveBySlug((await params).tr);
  if (!t) return {};
  return pageMetadata({ ...homeSeo(t.code), tr: t.code, alt: altPaths("home"), type: "book", absoluteTitle: true });
}

export default async function Home({ params }: { params: Promise<{ tr: string }> }) {
  const t = liveBySlug((await params).tr);
  if (!t) notFound();
  return <HomeView tr={t.code} />;
}
