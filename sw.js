const CACHE = "ilmisifa-v13";
const FILES = ["./", "index.html", "css/style.css", "js/app.js", "js/gorseller.js", "data/alimler.js", "data/sistemler.js",
  "data/bitkiler1.js", "data/bitkiler2.js", "data/bitkiler3.js", "data/bitkiler4.js", "data/tarifler.js", "js/tani.js", "js/ses.js", "js/ek.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/logo-720.jpg", "icons/favicon-64.png", "icons/maskable-192.png", "icons/maskable-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
