const CACHE_PREFIX = 'ramd-mobile:';
const CACHE = CACHE_PREFIX + '0.1.0';
const scope = self.registration.scope;
const game = new URL('index.html', scope).href;
const entry = new URL('./', scope).href;
const assets = [game, new URL('manifest.webmanifest', scope).href, new URL('icon.png', scope).href];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(assets)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  const cachedUrl = event.request.mode === 'navigate' && url.href === entry ? game : url.href;
  if (!assets.includes(cachedUrl)) return;

  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(cachedUrl) || Response.error();
  }));
});
