import type { Metadata } from "next";
import { chapters, getChapter } from "@/lib/book";
import { chapterPath, chapterSeoFor, pageMetadata } from "@/lib/seo";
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
  const seo = chapterSeoFor("en")[c.id] ?? { title: c.title.en, description: c.title.en };
  return pageMetadata({
    ...seo,
    lang: "en",
    alt: { fr: chapterPath(c, "fr"), en: chapterPath(c, "en") },
    type: "article",
  });
}

export default async function ChapterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ChapterView id={id} lang="en" />;
}
