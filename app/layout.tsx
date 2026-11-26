import type { Metadata, Viewport } from "next";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/700.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SettingsProvider } from "@/components/SettingsProvider";
import { bootScript, defaultSettings } from "@/lib/settings";

// Same policy as public/_headers (sent by Cloudflare), kept as a meta tag as a fallback.
// Inline scripts are required by the static export and by the settings boot script.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

export const metadata: Metadata = {
  title: {
    default: "Matn al-Akhdari — متن الأخضري",
    template: "%s · Matn al-Akhdari",
  },
  description:
    "Le Matn al-Akhdari (fiqh malikite des actes d'adoration) en arabe, avec traductions française et anglaise.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={defaultSettings.ui}
      dir="ltr"
      data-ui={defaultSettings.ui}
      data-mode={defaultSettings.mode}
      data-theme={defaultSettings.theme}
      data-font={defaultSettings.font}
      data-tashkil="on"
      suppressHydrationWarning
    >
      <head>
        {process.env.NODE_ENV === "production" && (
          <meta httpEquiv="Content-Security-Policy" content={CSP} />
        )}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <SettingsProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SettingsProvider>
      </body>
    </html>
  );
}
