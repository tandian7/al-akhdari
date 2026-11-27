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
import { ADSENSE_CLIENT, ADSENSE_SCRIPT } from "@/lib/ads";
import { OG_IMAGE, pageSeo, SITE_NAME, SITE_URL } from "@/lib/seo";
import { bootScript, defaultSettings } from "@/lib/settings";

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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: pageSeo.home.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: pageSeo.home.description,
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "fr_FR",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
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
        <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
        <script async src={ADSENSE_SCRIPT} crossOrigin="anonymous" />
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
