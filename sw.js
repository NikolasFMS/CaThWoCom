const CACHE_NAME = 'cathwocom-lovlyu-na-slove-v4';

const PRECACHE_URLS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './i18n.js',
  './categories_extra.js',
  './manifest.webmanifest',
  './icon.svg',
  './apple-touch-icon.png',
  './pwa-192x192.png',
  './pwa-512x512.png',
  './pwa-maskable-512x512.png',
  './assets/icons/book.svg',
  './assets/icons/candy.svg',
  './assets/icons/cars.svg',
  './assets/icons/cinema.svg',
  './assets/icons/city.svg',
  './assets/icons/contry.svg',
  './assets/icons/dishes.svg',
  './assets/icons/dog.svg',
  './assets/icons/dress.svg',
  './assets/icons/drinks.svg',
  './assets/icons/fruit.svg',
  './assets/icons/gadjet.svg',
  './assets/icons/job.svg',
  './assets/icons/music.svg',
  './assets/icons/sea.svg',
  './assets/icons/sport.svg',
  './assets/icons/toy.svg',
  './assets/icons/tree.svg'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('cathwocom-lovlyu-na-slove') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(self.registration.scope)) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match('./index.html') || caches.match('./'))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
