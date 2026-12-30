



const CACHE_NAME = 'imagin8-623-v0.24.0';
const FILES = [
  './',
  './index.html',
  './music-library.js?v=040',
  './hip-hop-picks.js?v=0160',
  './manifest.json',
  './icon.png',
  './studio.css?v=040',
  './accounts-config.js?v=0240',
  './accounts.js?v=0240',
  './studio.js?v=0240',
  './welcome.css?v=0220',
  './welcome-logo.webp',
  './studio-engine.js?v=040',
  './expanded-engine.js?v=040',
  './song-shortlist.js?v=0200',
  './expanded-ui.js?v=0170',
  './genre-browser.js?v=0210',
  './million-catalog.js?v=0150',
  './free-listening.js?v=0180',
  './whats-new.js?v=0190',
  './my-music.js?v=0200'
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
    fetch(event.request).then(response => {
      if(response.ok && new URL(event.request.url).pathname.endsWith('/expanded-catalog.json')){
        event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.put(event.request,response.clone())).catch(()=>{}));
      }
      return response;
    }).catch(() =>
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

