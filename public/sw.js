// Service worker of al-akhdari.org: makes the site installable and readable offline.
// - On install, every page listed in sitemap.xml is cached, with the CSS, JS and
//   fonts they use, so the whole book can be read without a connection.
// - Pages and the page data Next.js fetches when moving between pages (RSC):
//   network first (always the latest version), cache when offline.
// - /_next/static (hashed, never changes): cache first.
// - Other sites and the PDFs are never cached.
// Bump the version to drop every copy kept by older versions of this file.
const CACHE = "akhdari-v2";
const OFFLINE_FALLBACK = "/";

const sameOrigin = (url) => new URL(url, self.location.origin).origin === self.location.origin;

async function precacheAll() {
  const cache = await caches.open(CACHE);
  let pages = ["/", "/en/"];
  try {
    const xml = await (await fetch("/sitemap.xml", { cache: "no-store" })).text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    pages = [...new Set([...pages, ...locs])];
  } catch {}
  const assets = new Set();
  await Promise.all(
    pages.map(async (path) => {
      try {
        const res = await fetch(path, { cache: "no-store" });
        if (!res.ok) return;
        const html = await res.clone().text();
        await cache.put(path, res);
        for (const m of html.matchAll(/(?:href|src)="(\/_next\/static\/[^"]+)"/g)) assets.add(m[1]);
      } catch {}
    }),
  );
  await Promise.all(
    [...assets].map(async (path) => {
      try {
        const res = await fetch(path);
        if (!res.ok) return;
        if (path.endsWith(".css")) {
          const css = await res.clone().text();
          // Fonts are referenced relative to the stylesheet (../media/…).
          const base = new URL(path, self.location.origin);
          const fonts = [...css.matchAll(/url\(\s*["']?([^)"']+\.woff2?)["']?\s*\)/g)].map(
            (m) => new URL(m[1], base).pathname,
          );
          await Promise.all(
            [...new Set(fonts)].map(async (font) => {
              const r = await fetch(font).catch(() => null);
              if (r && r.ok) await cache.put(font, r);
            }),
          );
        }
        await cache.put(path, res);
      } catch {}
    }),
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(precacheAll().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !sameOrigin(req.url)) return;
  const url = new URL(req.url);
  if (url.pathname.startsWith("/pdf/")) return;

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
            return res;
          }),
      ),
    );
    return;
  }

  // Page data fetched by Next.js on client-side navigation (RSC payload). Served from the cache
  // first, it kept old versions of the site on screen: network first, like pages.
  const isRsc = req.headers.get("RSC") === "1" || url.searchParams.has("_rsc") || url.pathname.endsWith(".txt");
  if (isRsc) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match(req, { ignoreSearch: true })) || Response.error()),
    );
    return;
  }

  if (req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(url.pathname, copy));
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE);
          return (
            (await cache.match(url.pathname)) ||
            (await cache.match(url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`)) ||
            (await cache.match(url.pathname.startsWith("/en/") ? "/en/" : OFFLINE_FALLBACK)) ||
            Response.error()
          );
        }),
    );
    return;
  }

  // Other same-origin files (icons, images…): cache, refreshed in the background.
  event.respondWith(
    caches.match(req).then((hit) => {
      const fresh = fetch(req)
        .then((res) => {
          if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
          return res;
        })
        .catch(() => hit);
      return hit || fresh;
    }),
  );
});
