/* Finals offline cache. Page loads try the network first (so updates arrive as soon as you're online)
   and fall back to the cached copy offline. Your data lives in browser storage and GitHub, never in this cache. */
const CACHE = "finals-2026-12-07.1306";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"];
const PAGE = new URL("./index.html", self.registration.scope).href;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("finals-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          // GitHub API calls are never cached
  if (req.mode === "navigate") { e.respondWith(page()); return; }
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
async function page(){
  const cache = await caches.open(CACHE);
  try {
    const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(PAGE, {cache: "no-cache", signal: ctrl.signal});
    clearTimeout(t);
    if (res.ok) { await cache.put(PAGE, res.clone()); return res; }
    throw new Error(String(res.status));
  } catch (err) {
    return (await cache.match(PAGE)) || (await cache.match(new URL("./", self.registration.scope).href)) || Response.error();
  }
}
