// LISAN service worker: offline fallback for pages, cache-first for immutable static assets.
// Personal data (pages, API, Server Actions) is never cached.

const VERSION = "lisan-v2";
const STATIC_CACHE = `${VERSION}-static`;
const OFFLINE_URLS = { en: "/en/offline", ar: "/ar/offline" };
// The offline page in the language of the page being opened.
const offlineUrlFor = (url) => (url.pathname === "/ar" || url.pathname.startsWith("/ar/") ? OFFLINE_URLS.ar : OFFLINE_URLS.en);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll([OFFLINE_URLS.en, OFFLINE_URLS.ar, "/icons/icon-192.png", "/icons/icon-512.png"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Pages: always go to the network; show the offline page if it fails.
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match(offlineUrlFor(url))));
    return;
  }

  // Build assets and icons are content-hashed or versioned, so cache-first is safe.
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          }),
      ),
    );
  }
});
