const CACHE_NAME = "fasikaw-tech-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./dld-quiz.html",
  "./style.css",
  "./script.js"
];

// Install event: አስፈላጊ ፋይሎችን ያስቀምጣል
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate event: የድሮ Cache ያጸዳል
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch event: መጀመሪያ አዲሱን ከኢንተርኔት ያመጣል፣ ኢንተርኔት ከሌለ ከተቀመጠው ይከፍታል
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
