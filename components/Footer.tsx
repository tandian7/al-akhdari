import Link from "next/link";
import { T } from "./T";

export const SUPPORT_URL = "https://buymeacoffee.com/lansanacisse";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="support">
        <a className="bmc" href={SUPPORT_URL} aria-label="Soutenir le projet sur Buy me a coffee (nouvel onglet)" target="_blank" rel="noopener noreferrer">
          <picture>
            <source srcSet="/bmc-logo.webp" type="image/webp" />
            <img
              src="/bmc-logo.png"
              alt="Buy me a coffee — soutenir le projet"
              width={404}
              height={82}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </a>
      </div>

      <div className="footer-bar">
        <p className="footer-copy">© {year} Matn al-Akhdari</p>
        <nav className="footer-links" aria-label="Liens légaux">
          <Link href="/mentions-legales/">
            <T k="legal" />
          </Link>
          <Link href="/confidentialite/">
            <T k="privacy" />
          </Link>
          <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
            <T k="supportUs" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
