// Kloarte's service worker (PWA, docs/plan-web.md 3.6): keeps the whole app (page, .NET runtime and assemblies, fixture
// catalogue) in the browser's cache, so it starts offline, e.g. in a theatre without network. The build (vite.config.ts)
// fills in the version and the page's own files (cached at install); the .NET files are cached when the runtime first
// loads them (it loads all of them at the first start). A new version starts a new cache and drops the old one.
const VERSION = '463306d82751';
const FILES = ["./","./assets/index-Cfh7rORQ.css","./assets/index-TKBR99Yb.js","./data/fixture_catalog.json","./help.html","./icon.svg","./index.html","./manifest.webmanifest"];
const CACHE = 'kloarte-' + VERSION;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('kloarte-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Cache first for the app's own files (they change only with a new version); everything else goes to the network.
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const url = new URL(request.url);
      const key = url.pathname.endsWith('/') ? new Request(url.origin + url.pathname + 'index.html') : request;
      const hit = await cache.match(key, { ignoreSearch: true });
      if (hit) return hit;
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') await cache.put(key, response.clone());
      return response;
    }),
  );
});
