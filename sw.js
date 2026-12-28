// Network-first to preserve live updates from Pages. Only manage this app's files.
const CACHE_PREFIX = "exam-quiz-pwa-v";
const CACHE_NAME = CACHE_PREFIX + "12.1";
const ASSETS = [
  "./", "./index.html", "./styles.css", "./app.js", "./backup.js",
  "./questions.js", "./questions_extra.js", "./accounting_practice.js",
  "./accounting.js", "./bdg.js", "./courses.js", "./manifest.json",
  "./icon.svg", "./icon-192.png", "./icon-512.png", "./ui.svg", "./books.webp"
];
const urls = new Set(ASSETS.map(file => new URL(file, self.registration.scope).href));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([...urls].map(url => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  url.search = "";
  url.hash = "";
  if (!urls.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    let response;
    try {
      response = await fetch(event.request);
      if (response.ok) {
        await cache.put(url.href, response.clone()).catch(() => {});
        return response;
      }
    } catch { /* offline */ }
    return (await cache.match(url.href)) || response || Response.error();
  })());
});
