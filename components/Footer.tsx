import Link from "next/link";
import { T } from "./T";
import { paths } from "@/lib/routes";
import type { Tr } from "@/lib/translations";

export function Footer({ tr }: { tr: Tr }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-support">
        <a
          className="kofi-btn"
          href="https://ko-fi.com/tandian"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="https://storage.ko-fi.com/cdn/cup-border.png" alt="" width={24} height={19} />
          <T k="support" />
        </a>
      </div>
      <div className="footer-bar">
        <p className="footer-copy">© {year} Matn al-Akhdari</p>
        <nav className="footer-links" aria-label={tr === "en" ? "Legal links" : tr === "fr" ? "Liens légaux" : "روابط قانونية"}>
          <Link href={paths.legal(tr)}>
            <T k="legal" />
          </Link>
          <Link href={paths.privacy(tr)}>
            <T k="privacy" />
          </Link>
        </nav>
      </div>
    </footer>
  );
}
