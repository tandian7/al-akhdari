import Link from "next/link";
import { T } from "./T";

export const SUPPORT_URL = "https://buymeacoffee.com/lansanacisse";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <section className="support" aria-labelledby="support-title">
        <h2 id="support-title">
          <T k="support" />
        </h2>
        <a className="bmc" href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 7h12l-1.4 13a1.5 1.5 0 0 1-1.5 1.3H8.9a1.5 1.5 0 0 1-1.5-1.3L6 7Zm-1-3h14l1 3H4l1-3Zm2.3 8h9.4"
            />
          </svg>
          Buy me a coffee
        </a>
      </section>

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
