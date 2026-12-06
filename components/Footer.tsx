import Link from "next/link";
import { T } from "./T";
import { paths, type PageLang } from "@/lib/routes";

export function Footer({ lang }: { lang: PageLang }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-bar">
        <p className="footer-copy">© {year} Matn al-Akhdari</p>
        <nav className="footer-links" aria-label={lang === "en" ? "Legal links" : "Liens légaux"}>
          <Link href={paths.legal(lang)}>
            <T k="legal" />
          </Link>
          <Link href={paths.privacy(lang)}>
            <T k="privacy" />
          </Link>
          <a href="https://ko-fi.com/lansanacisse" target="_blank" rel="noopener noreferrer">
            <T k="support" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
