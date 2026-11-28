"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  applySettings,
  defaultSettings,
  defaultSettingsFor,
  sanitizeSettings,
  settingsForPage,
  STORAGE_KEY,
  type Settings,
} from "@/lib/settings";
import type { PageLang } from "@/lib/routes";

interface Ctx {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
}

const SettingsContext = createContext<Ctx>({
  settings: defaultSettings,
  update: () => {},
});

function readStored(lang: PageLang): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? settingsForPage(sanitizeSettings(JSON.parse(raw)), lang) : defaultSettingsFor(lang);
  } catch {
    return defaultSettingsFor(lang);
  }
}

export function SettingsProvider({
  lang,
  children,
}: {
  lang: PageLang;
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<Settings>(() => defaultSettingsFor(lang));

  useEffect(() => {
    setSettings(readStored(lang));
  }, [lang]);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      applySettings(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable: settings still apply for this visit */
      }
      return next;
    });
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, update }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
