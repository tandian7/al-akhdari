/** Google Analytics 4 configuration (property "al-akhdari.org"). */
export const GA_MEASUREMENT_ID = "G-CG5SBC96LV";

export const GA_SCRIPT = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

/**
 * Runs before gtag.js loads. Consent Mode v2: every signal starts as "denied", and the
 * Google consent message already shown for AdSense updates them with the visitor's choice.
 * Without consent, Analytics sets no cookie and only sends cookieless pings.
 */
export const GA_BOOT_SCRIPT = [
  "window.dataLayer = window.dataLayer || [];",
  "function gtag(){dataLayer.push(arguments);}",
  "gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });",
  "gtag('js', new Date());",
  `gtag('config', '${GA_MEASUREMENT_ID}');`,
].join("\n");
