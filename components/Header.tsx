import Link from "next/link";
import { SettingsLink } from "./SettingsLink";
import { L, T } from "./T";
import { bookInfo } from "@/lib/book";
import { paths } from "@/lib/routes";
import type { Tr } from "@/lib/translations";

export function Header({ tr }: { tr: Tr }) {
  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        <T k="skipToContent" />
      </a>
      <div className="header-inner">
        <Link href={paths.home(tr)} className="brand">
          <span className="brand-ar" lang="ar" dir="rtl">
            {bookInfo.shortTitle.ar}
          </span>
          <span className="brand-latin">
            <L text={bookInfo.shortTitle} />
          </span>
        </Link>
        <nav className="header-nav" aria-label="Navigation">
          <Link href={`${paths.home(tr)}#sommaire`} className="header-link header-link-toc">
            <T k="contents" />
          </Link>
          <Link href={paths.about(tr)} className="header-link header-link-about">
            <T k="about" />
          </Link>
          <SettingsLink tr={tr} />
        </nav>
      </div>
    </header>
  );
}
