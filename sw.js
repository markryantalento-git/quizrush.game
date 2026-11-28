const CACHE_NAME = "quick-rush-shell-v1";
const APP_SHELL = [
  "./Quiz_Rush.html",
  "./manifest.webmanifest",
  "./vendor/three.min.js",
  "./vendor/pdf.min.js",
  "./vendor/pdf.worker.min.js",
  "./icons/quick-rush-192.svg",
  "./icons/quick-rush-512.svg",
  "./icons/quick-rush-logo.svg"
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
            caches.open(CACHE_NAME).then(cache => cache.put("./Quiz_Rush.html", copy));
          }
          return response;
        })
        .catch(() => caches.match("./Quiz_Rush.html"))
    );
    return;
  }

  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
