// 期末全科刷题宝 Service Worker（v10：新增大数据治理全套期末题库与 20 分脏数据表案例）
const CACHE_NAME = "exam-quiz-pwa-v10";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./questions.js",
  "./questions_extra.js",
  "./accounting_practice.js",
  "./accounting.js",
  "./bdg.js",
  "./courses.js",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
