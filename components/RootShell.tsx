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
import { ADSENSE_CLIENT, ADSENSE_SCRIPT } from "@/lib/ads";
import { GA_INIT, GA_SCRIPT } from "@/lib/analytics";
import type { PageLang } from "@/lib/routes";
import { bootScript, defaultSettingsFor } from "@/lib/settings";

// Same policy as public/_headers (sent by Cloudflare), kept as a meta tag as a fallback.
// Inline scripts are required by the static export and by the settings boot script.
// Google AdSense and its consent message load scripts, images and frames from many
// Google domains, hence the https: sources.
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
        {process.env.NODE_ENV === "production" && (
          <>
            <script async src={GA_SCRIPT} />
            <script dangerouslySetInnerHTML={{ __html: GA_INIT }} />
          </>
        )}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
        <script async src={ADSENSE_SCRIPT} crossOrigin="anonymous" />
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
            data-cf-beacon='{"token": "a000033ac52441aeaab916d232bbe109"}'
          />
      )}
      </body>
    </html>
  );
}
