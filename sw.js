/* Service Worker der C++ Lernapp
 * Strategie:
 *   - App-Shell wird bei "install" vollstaendig vorgeladen  -> App laeuft offline
 *   - Navigationen: network-first mit Fallback auf den Cache -> neue Version kommt schnell an
 *   - Statische Dateien: stale-while-revalidate               -> schnell + selbstheilend
 *   - version.json: immer aus dem Netz                        -> Grundlage fuer Update-Hinweis
 *
 * Automatisches Update:
 *   Beim Erhoehen von APP_VERSION wird diese Datei byteweise anders. Der Browser
 *   erkennt das bei jeder registration.update()-Pruefung, installiert den neuen SW
 *   im Hintergrund und die App zeigt das Update-Banner an.
 */

const APP_VERSION = '1.0.0';
const CACHE = `cpp-lernapp-v${APP_VERSION}`;

const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './version.json',
  './css/style.css',
  './js/app.js',
  './js/highlight.js',
  './js/games.js',
  './js/data/curriculum-1.js',
  './js/data/curriculum-2.js',
  './js/data/curriculum-3.js',
  './js/data/exercises.js',
  './js/data/games-data.js',
  './js/data/reference.js',
  './icons/icon-64.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Einzeln laden, damit eine fehlende Datei nicht die ganze Installation kippt.
    await Promise.all(PRECACHE.map(async (url) => {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res.ok) await cache.put(url, res);
      } catch (err) {
        console.warn('[sw] precache fehlgeschlagen:', url, err);
      }
    }));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    if (self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.enable(); } catch (_) {}
    }
    await self.clients.claim();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.postMessage({ type: 'ACTIVATED', version: APP_VERSION }));
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') self.skipWaiting();
  if (data.type === 'GET_VERSION' && event.source) {
    event.source.postMessage({ type: 'VERSION', version: APP_VERSION });
  }
});

function isVersionFile(url) {
  return url.pathname.endsWith('/version.json');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Fremde Hosts nicht anfassen

  // version.json: immer frisch versuchen (Update-Erkennung), sonst aus dem Cache
  if (isVersionFile(url)) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: 'no-store' });
        const cache = await caches.open(CACHE);
        cache.put(req, fresh.clone());
        return fresh;
      } catch (_) {
        return (await caches.match(req)) ||
          new Response('{}', { headers: { 'Content-Type': 'application/json' } });
      }
    })());
    return;
  }

  // Navigationen: network-first
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const preload = await event.preloadResponse;
        if (preload) return preload;
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE);
        cache.put('./index.html', fresh.clone());
        return fresh;
      } catch (_) {
        const cached = await caches.match('./index.html');
        return cached || new Response(
          '<h1>Offline</h1><p>Die App wurde noch nicht vollstaendig gespeichert.</p>',
          { headers: { 'Content-Type': 'text/html; charset=utf-8' }, status: 503 }
        );
      }
    })());
    return;
  }

  // Rest: stale-while-revalidate
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    const network = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    return cached || (await network) ||
      new Response('', { status: 504, statusText: 'offline' });
  })());
});
