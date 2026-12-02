const CACHE_NAME = "quiz-rush-shell-v116";
const APP_SHELL = [
  "./index.html",
  "./Quiz_Rush.html",
  "./privacy.html",
  "./terms.html",
  "./manifest.webmanifest",
  "./firebase-config.js",
  "./vendor/FIREBASE-LICENSE.txt",
  "./vendor/three.min.js",
  "./vendor/pdf.min.js",
  "./vendor/pdf.worker.min.js",
  "./vendor/firebase-app-compat.js",
  "./vendor/firebase-auth-compat.js",
  "./vendor/firebase-firestore-compat.js",
  "./icons/quick-rush-192.svg",
  "./icons/quick-rush-512.svg",
  "./icons/quick-rush-logo.svg",
  "./icons/quick-rush-share.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            const url = new URL(request.url);
            const key = url.pathname.endsWith("/") ? new URL("index.html", url).href : request.url;
            caches.open(CACHE_NAME).then(cache => cache.put(key, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then(cached => cached || caches.match("./Quiz_Rush.html")))
    );
    return;
  }

  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
