const CACHE = 'puzzlebox-v2';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './script.js',
  './manifest.json'
];

self.addEventListener('install', ev => {
  self.skipWaiting();
  ev.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', ev => {
  ev.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', ev => {
  ev.respondWith(
    caches.match(ev.request).then(resp => {
      if (resp) {
        // update cache in background
        fetch(ev.request).then(r => {
          if (r && r.ok) {
            caches.open(CACHE).then(c => c.put(ev.request, r.clone()));
          }
        }).catch(()=>{});
        return resp;
      }
      return fetch(ev.request);
    }).catch(()=> fetch(ev.request))
  );
});
