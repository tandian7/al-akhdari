import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/700.css";
import "@/app/globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ServiceWorker } from "@/components/ServiceWorker";
import { SettingsProvider } from "@/components/SettingsProvider";
import type { PageLang } from "@/lib/routes";
import { bootScript, defaultSettingsFor } from "@/lib/settings";

// Same policy as public/_headers (sent by Cloudflare), kept as a meta tag as a fallback.
// Inline scripts are required by the static export and by the settings boot script.
// Cloudflare loads a script from another domain, hence the https: sources.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https:",
  "style-src 'self' 'unsafe-inline' https:",
  "img-src 'self' data: https:",
  "font-src 'self' https:",
  "connect-src 'self' https:",
  "frame-src https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

/** The <html> document shared by the French and English root layouts. */
export function RootShell({ lang, children }: { lang: PageLang; children: React.ReactNode }) {
  const d = defaultSettingsFor(lang);
  return (
    <html
      lang={d.ui}
      dir="ltr"
      data-ui={d.ui}
      data-mode={d.mode}
      data-theme={d.theme}
      data-font={d.font}
      data-tashkil="on"
      suppressHydrationWarning
    >
      <head>
        {process.env.NODE_ENV === "production" && (
          <meta httpEquiv="Content-Security-Policy" content={CSP} />
        )}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script dangerouslySetInnerHTML={{ __html: bootScript(lang) }} />
      </head>
      <body>
        <SettingsProvider lang={lang}>
          <Header lang={lang} />
          <main id="main">{children}</main>
          <Footer lang={lang} />
        </SettingsProvider>
        <ServiceWorker />
        {process.env.NODE_ENV === "production" && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token": "ec68f0b81dba49ef8064ce56404a162e"}'
          />
      )}
      </body>
    </html>
  );
}
