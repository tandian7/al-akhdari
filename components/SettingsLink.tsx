"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { paths } from "@/lib/routes";
import type { Tr } from "@/lib/translations";
import { T } from "./T";

/** Opens the settings page, remembering the page (and paragraph) to come back to. */
export function SettingsLink({ tr }: { tr: Tr }) {
  const pathname = usePathname() ?? "/";
  const settings = paths.settings(tr);
  const onSettings = pathname === settings || pathname === settings.slice(0, -1);
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);
  return (
    <Link
      href={onSettings ? settings : `${settings}?from=${encodeURIComponent(pathname + hash)}`}
      className="icon-btn"
      aria-current={onSettings ? "page" : undefined}
    >
      <span className="icon-btn-label">
        <T k="settings" />
      </span>
    </Link>
  );
}
