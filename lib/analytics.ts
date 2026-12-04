/** Google Analytics 4 configuration. */
export const GA_ID = "G-CG5SBC96LV";

export const GA_SCRIPT = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

/** Inline snippet that defines gtag() and sends the first page view. */
export const GA_INIT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`;
