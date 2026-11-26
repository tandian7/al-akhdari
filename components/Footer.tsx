import Link from "next/link";
import { T } from "./T";

export const SUPPORT_URL = "https://ko-fi.com/I4K32BBXML";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="support">
        <a
          className="kofi"
          href={SUPPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Soutenir le projet sur Ko-fi (nouvel onglet)"
        >
          <svg className="kofi-cup" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              fill="currentColor"
              d="M4 5h13a1 1 0 0 1 1 1v1h1.5A3.5 3.5 0 0 1 23 10.5v.5a3.5 3.5 0 0 1-3.5 3.5H18A6 6 0 0 1 12 20H9a6 6 0 0 1-6-6V6a1 1 0 0 1 1-1Zm14 4v3.5h1.5A1.5 1.5 0 0 0 21 11v-.5A1.5 1.5 0 0 0 19.5 9H18Z"
            />
            <path
              fill="#72a4f2"
              d="M10.5 15.2c-.2 0-.3-.1-.5-.2-1.6-1.3-3-2.5-3-3.8 0-1 .8-1.7 1.7-1.7.7 0 1.3.4 1.8 1 .5-.6 1.1-1 1.8-1 .9 0 1.7.7 1.7 1.7 0 1.3-1.4 2.5-3 3.8-.2.1-.3.2-.5.2Z"
            />
          </svg>
          Support me on Ko-fi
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
