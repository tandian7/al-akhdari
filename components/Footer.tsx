import Link from "next/link";
import { T } from "./T";

export const SUPPORT_URL = "https://ko-fi.com/tandian";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="support">
        <a className="kofi" href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
          {/* Official Ko-fi button image, served by Ko-fi */}
          <img
            src="https://storage.ko-fi.com/cdn/kofi6.png?v=6"
            alt="Buy Me a Coffee at ko-fi.com"
            width={143}
            height={36}
            loading="lazy"
            decoding="async"
          />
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
