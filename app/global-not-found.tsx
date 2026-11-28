import type { Metadata } from "next";
import Link from "next/link";
import { L } from "@/components/T";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = {
  title: "Page introuvable | Matn al-Akhdari",
  robots: { index: false, follow: true },
};

/** 404 page for any unknown URL (French and English root layouts share it). */
export default function GlobalNotFound() {
  return (
    <RootShell lang="fr">
      <article className="prose not-found">
        <h1>
          <L text={{ fr: "Page introuvable", en: "Page not found", ar: "الصفحة غير موجودة" }} />
        </h1>
        <p>
          <L
            text={{
              fr: "Cette page n'existe pas ou a été déplacée.",
              en: "This page does not exist or has moved.",
              ar: "هذه الصفحة غير موجودة أو نُقلت.",
            }}
          />
        </p>
        <p>
          <Link href="/" className="btn-primary">
            <L text={{ fr: "Retour à l'accueil", en: "Back to home", ar: "العودة إلى الصفحة الرئيسية" }} />
          </Link>
        </p>
      </article>
    </RootShell>
  );
}
