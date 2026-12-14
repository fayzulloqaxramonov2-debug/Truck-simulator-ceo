var CACHE_VERSION = "global-empire-v1";
var CACHE_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/app-icon.svg",
  "./assets/app-icon-192.png",
  "./assets/app-icon-512.png",
  "./css/style.css",
  "./css/fleet.css",
  "./css/emploees.css",
  "./css/map.css",
  "./css/office-panels.css",
  "./js/trucks.js",
  "./js/save.js",
  "./js/fleet.js",
  "./js/employees.js",
  "./js/main.js",
  "./js/map.js",
  "./js/office-panels.js",
  "./js/game-enhancements.js",
  "./js/pwa.js",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(function (cache) {
      return cache.addAll(CACHE_FILES);
    }),
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (key) {
            return key !== CACHE_VERSION;
          })
          .map(function (key) {
            return caches.delete(key);
          }),
      );
    }),
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(function (cachedResponse) {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then(function (networkResponse) {
          if (
            networkResponse &&
            networkResponse.ok &&
            event.request.url.startsWith(self.location.origin)
          ) {
            var responseCopy = networkResponse.clone();
            caches.open(CACHE_VERSION).then(function (cache) {
              cache.put(event.request, responseCopy);
            });
          }

          return networkResponse;
        })
        .catch(function () {
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }

          return Response.error();
        });
    }),
  );
});
