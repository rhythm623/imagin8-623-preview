



const CACHE_NAME = 'imagin8-623-v0.3.3';
const FILES = [
  './',
  './index.html',
  './music-library.js?v=032',
  './manifest.json',
  './icon.png',
  './stage.webp',
  './studio.css?v=033',
  './studio.js?v=033',
  './studio-engine.js?v=033'
];


self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(
        FILES.map(file =>
          cache.add(new Request(file, {
            cache: 'reload'
          }))
        )
      )
    )
  );

  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key =>
            key.startsWith('imagin8-623-') &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (
    event.request.method !== 'GET' ||
    new URL(event.request.url).origin !== self.location.origin
  ) return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then(response => {
        if (response) return response;

        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }

        return Response.error();
      })
    )
  );
});
