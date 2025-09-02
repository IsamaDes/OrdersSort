// this service worker caches static assets and API responses

const CACHE_NAME = "my-site-cache-v1";
const DATA_CACHE_NAME = "data-cache-v1";

const urlsToCache = [
  "/",
  "/styles/main.css",
  "/scripts/main.js",
  "/offline.html",
];

// Install event – cache static assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Opened static cache");
      return cache.addAll(urlsToCache);
    })
  );
});

// Fetch event – handle both static and API requests
self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);

  // If request is to an API endpoint (e.g. /api/...)
  if (requestUrl.pathname.startsWith("/api/")) {
    event.respondWith(
      caches.open(DATA_CACHE_NAME).then((cache) => {
        return fetch(event.request)
          .then((response) => {
            // Clone response so we can cache it
            cache.put(event.request, response.clone());
            return response;
          })
          .catch(() => {
            // If network fails, try cache
            return cache.match(event.request);
          });
      })
    );
  } else {
    // Otherwise handle static assets
    event.respondWith(
      caches.match(event.request).then((response) => {
        return (
          response ||
          fetch(event.request).catch(() => {
            // fallback if offline
            if (event.request.mode === "navigate") {
              return caches.match("/offline.html");
            }
          })
        );
      })
    );
  }
});
