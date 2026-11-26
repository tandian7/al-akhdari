import Link from "next/link";
import { LangToggle } from "./LangToggle";
import { SettingsPanel } from "./SettingsPanel";
import { L, T } from "./T";
import { bookInfo } from "@/lib/book";

export function Header() {
  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        <T k="skipToContent" />
      </a>
      <div className="header-inner">
        <Link href="/" className="brand">
          <span className="brand-ar" lang="ar" dir="rtl">
            {bookInfo.shortTitle.ar}
          </span>
          <span className="brand-latin">
            <L text={bookInfo.shortTitle} />
          </span>
        </Link>
        <nav className="header-nav" aria-label="Navigation">
          <Link href="/#sommaire" className="header-link header-link-toc">
            <T k="contents" />
          </Link>
          <Link href="/a-propos/" className="header-link header-link-about">
            <T k="about" />
          </Link>
          <LangToggle />
          <SettingsPanel />
        </nav>
      </div>
    </header>
  );
}
