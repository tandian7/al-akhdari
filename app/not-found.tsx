import type { Metadata } from "next";
import Link from "next/link";
import { L } from "@/components/T";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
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
  );
}
