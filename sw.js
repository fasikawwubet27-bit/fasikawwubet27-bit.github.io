const CACHE_NAME = "fasikaw-tech-v6";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./script (1).js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-192.jpg",
  "./icon-512.jpg",
  "./photo_2026-11-22_13-45-28.jpg",
  "./dld-quiz.html",
  "./Chapter1_10TF_10SA_fasikaw.html",
  "./Chapter1_Digital_Systems_Quiz_fasikaw.html",
  "./Chapter2_Slides1_to_51_Quiz.html",
  "./Database_Systems_100_ExitExam_fasikaw.html",
  "./grade9/index.html",
  "./grade9/style.css",
  "./grade9/script.js",
  "./grade9/pdfs/chemistry.pdf"
];

// 1. Install: ፋይሎቹን ስልክ/ኮምፒውተር ላይ ያስቀምጣል
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        ASSETS_TO_CACHE.map((url) => cache.add(url))
      );
    })
  );
  self.skipWaiting();
});

// 2. Activate: የቆየውን Cache ያጸዳል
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

// 3. Fetch: Offline ሲሆን ከተቀመጠው ያወጣል
self.addEventListener("fetch", (event) => {
  if (!event.request.url.startsWith(self.location.origin)) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      });
    })
  );
});
