// Network-first to preserve live updates from Pages. Only manage this app's files.
const CACHE_PREFIX = "exam-quiz-pwa-v";
const CACHE_NAME = CACHE_PREFIX + "15";
const ASSETS = [
  "./", "./index.html", "./styles.css", "./app.js", "./backup.js", "./offline.js",
  "./questions.js", "./questions_extra.js", "./db_mocks.js", "./db_ra_sql.js",
  "./accounting_practice.js", "./accounting.js", "./bdg.js", "./marx.js", "./courses.js", "./manifest.json",
  "./icon.svg", "./icon-192.png", "./icon-512.png", "./ui.svg", "./books.webp",
  "./apple-touch-icon.png", "./icon-maskable.png"
];
const urls = new Set(ASSETS.map(file => new URL(file, self.registration.scope).href));
const reload = url => new Request(url, { cache: "reload" });

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Activate only after one complete copy, including the manifest start URL.
    await cache.addAll([...urls].map(reload));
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

async function verifyFiles() {
  const cache = await caches.open(CACHE_NAME);
  const missing = [];
  await Promise.all([...urls].map(async url => {
    if (!(await cache.match(url))?.ok) missing.push(url);
  }));
  if (!missing.length) return true;
  // Storage may have been reclaimed while the Home Screen app was closed.
  // Only fill the holes, leaving the rest of the working copy in place.
  await cache.addAll(missing.map(reload));
  const repaired = await Promise.all(missing.map(url => cache.match(url)));
  return repaired.every(r => r?.ok);
}

self.addEventListener("message", event => {
  if (event.data?.type !== "quiz:check" || !event.source) return;
  event.waitUntil((async () => {
    const ready = await verifyFiles().catch(() => false);
    event.source.postMessage({ type: "quiz:status", request: event.data.request, ready });
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  url.search = "";
  url.hash = "";
  if (!urls.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME).catch(() => null);
    const saved = await cache?.match(url.href).catch(() => null);
    if (saved && self.navigator.onLine === false) return saved;
    // A weak connection must not block access to the saved question banks.
    const signal = new AbortController();
    const timeout = saved && setTimeout(() => signal.abort(), 2500);
    try {
      const response = await fetch(event.request, { cache: "no-cache", signal: signal.signal });
      if (!response.ok || response.redirected) return saved || response;
      if (cache) {
        await cache.put(url.href, response.clone()).catch(() => {});
        if (signal.signal.aborted && saved) return saved;
      }
      return response;
    } catch {
      return saved || Response.error();
    } finally {
      if (timeout) clearTimeout(timeout);
    }
  })());
});
