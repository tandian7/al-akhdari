import Link from "next/link";
import { T } from "./T";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-bar">
        <p className="footer-copy">© {year} Matn al-Akhdari</p>
        <nav className="footer-links" aria-label="Liens légaux">
          <Link href="/mentions-legales/">
            <T k="legal" />
          </Link>
          <Link href="/confidentialite/">
            <T k="privacy" />
          </Link>
        </nav>
      </div>
    </footer>
  );
}
