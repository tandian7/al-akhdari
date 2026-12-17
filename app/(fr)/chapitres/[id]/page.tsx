import type { Metadata } from "next";
import { chapters, getChapter } from "@/lib/book";
import { chapterAlt, chapterSeoOf, pageMetadata } from "@/lib/seo";
import { ChapterView } from "@/components/views/ChapterView";

export function generateStaticParams() {
  return chapters.map((c) => ({ id: c.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const c = getChapter(id);
  if (!c) return {};
  return pageMetadata({ ...chapterSeoOf(c, "fr"), tr: "fr", alt: chapterAlt(c), type: "article" });
}

export default async function ChapterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ChapterView id={id} tr="fr" />;
}
