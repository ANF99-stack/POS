/* AE POS PWA service worker
 * Cache the application shell and local PWA assets only.
 * Do not cache Google Apps Script/API responses or external CDN assets.
 */
const CACHE_NAME = 'ae-pos-pwa-github-v1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './pwa-192x192.png',
  './pwa-512x512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Only handle same-origin GET requests; API requests and external resources stay network-managed.
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Navigation: prefer network for the latest app, fall back to cached shell if offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
        }
        return response;
      }).catch(async () => {
        return (await caches.match(request)) || (await caches.match('./index.html')) || Response.error();
      })
    );
    return;
  }

  // Local shell assets: cache-first, then network.
  if (APP_SHELL.some((path) => new URL(path, self.registration.scope).href === url.href)) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((response) => {
        if (response && response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
        return response;
      }))
    );
  }
});
