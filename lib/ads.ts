/** Google AdSense configuration. */
export const ADSENSE_CLIENT = "ca-pub-1071395622592946";

/**
 * Ad unit IDs ("data-ad-slot"), created in AdSense → Annonces → Par bloc d'annonces.
 * An empty value hides the slot.
 */
export const AD_SLOTS = {
  home: "",
  chapter: "",
} as const;

export const ADSENSE_SCRIPT = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
