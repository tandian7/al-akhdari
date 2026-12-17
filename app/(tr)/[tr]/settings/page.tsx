import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SettingsForm } from "@/components/SettingsForm";
import { LIVE, liveBySlug } from "@/lib/translations";

export function generateStaticParams() {
  return LIVE.filter((t) => t.slug !== "").map((t) => ({ tr: t.slug }));
}

export const dynamicParams = false;

// A page for the reader's own preferences: not for search engines.
export async function generateMetadata({ params }: { params: Promise<{ tr: string }> }): Promise<Metadata> {
  const t = liveBySlug((await params).tr);
  return { title: t?.code === "en" ? "Settings" : "الإعدادات", robots: { index: false, follow: true } };
}

export default async function Page({ params }: { params: Promise<{ tr: string }> }) {
  const t = liveBySlug((await params).tr);
  if (!t) notFound();
  return <SettingsForm tr={t.code} />;
}
