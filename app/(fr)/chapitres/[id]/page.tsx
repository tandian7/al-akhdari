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
  const seo = chapterSeoFor("fr")[c.id] ?? { title: c.title.fr, description: c.title.fr };
  return pageMetadata({
    ...seo,
    lang: "fr",
    alt: { fr: chapterPath(c, "fr"), en: chapterPath(c, "en") },
    type: "article",
  });
}

export default async function ChapterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ChapterView id={id} lang="fr" />;
}
