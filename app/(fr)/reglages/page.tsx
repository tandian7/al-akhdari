import type { Metadata } from "next";
import { SettingsForm } from "@/components/SettingsForm";

// A page for the reader's own preferences: not for search engines.
export const metadata: Metadata = { title: "Réglages", robots: { index: false, follow: true } };

export default function Page() {
  return <SettingsForm tr="fr" />;
}
