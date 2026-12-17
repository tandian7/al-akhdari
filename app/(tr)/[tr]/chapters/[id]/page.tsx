import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { chapters, getChapter } from "@/lib/book";
import { chapterAlt, chapterSeoOf, pageMetadata } from "@/lib/seo";
import { LIVE, liveBySlug } from "@/lib/translations";
import { ChapterView } from "@/components/views/ChapterView";

export function generateStaticParams() {
  return LIVE.filter((t) => t.slug !== "").flatMap((t) => chapters.map((c) => ({ tr: t.slug, id: c.id })));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tr: string; id: string }>;
}): Promise<Metadata> {
  const { tr, id } = await params;
  const t = liveBySlug(tr);
  const c = getChapter(id);
  if (!t || !c) return {};
  return pageMetadata({ ...chapterSeoOf(c, t.code), tr: t.code, alt: chapterAlt(c), type: "article" });
}

export default async function ChapterPage({ params }: { params: Promise<{ tr: string; id: string }> }) {
  const { tr, id } = await params;
  const t = liveBySlug(tr);
  if (!t) notFound();
  return <ChapterView id={id} tr={t.code} />;
}
